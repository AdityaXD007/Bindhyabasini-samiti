import io
import json
from pathlib import Path
from unittest import mock

import pytest
from django.contrib.auth.models import Group
from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from PIL import Image

from content.models import Notice, Photo
from core import revalidate
from core.models import SiteSettings
from core.sample import has_sample_content
from core.sample_assets import placeholder_pdf
from core.validators import validate_image, validate_pdf


def image_bytes(fmt="JPEG", size=(20, 20)):
    buf = io.BytesIO()
    Image.new("RGB", size, "red").save(buf, fmt)
    return buf.getvalue()


# --- uploads ---------------------------------------------------------------------


def test_valid_images_pass():
    for fmt, name in (("JPEG", "a.jpg"), ("PNG", "a.png"), ("WEBP", "a.webp")):
        validate_image(SimpleUploadedFile(name, image_bytes(fmt)))


def test_bad_images_rejected():
    with pytest.raises(ValidationError):
        validate_image(SimpleUploadedFile("a.jpg", b"not an image"))
    with pytest.raises(ValidationError):
        validate_image(SimpleUploadedFile("a.gif", image_bytes("GIF")))
    with pytest.raises(ValidationError):
        validate_image(SimpleUploadedFile("a.jpg", b"<svg xmlns='http://www.w3.org/2000/svg'/>"))


def test_image_size_limit(settings):
    settings.MAX_IMAGE_UPLOAD_MB = 0
    with pytest.raises(ValidationError, match="too large"):
        validate_image(SimpleUploadedFile("a.jpg", image_bytes()))


def test_pdf_validation(settings):
    validate_pdf(SimpleUploadedFile("ok.pdf", placeholder_pdf("x").read()))
    with pytest.raises(ValidationError):
        validate_pdf(SimpleUploadedFile("fake.pdf", b"MZ\x90 executable"))
    with pytest.raises(ValidationError):
        validate_pdf(SimpleUploadedFile("doc.exe", placeholder_pdf("x").read()))
    settings.MAX_PDF_UPLOAD_MB = 0
    with pytest.raises(ValidationError, match="too large"):
        validate_pdf(SimpleUploadedFile("ok.pdf", placeholder_pdf("x").read()))


@pytest.mark.django_db
def test_uploaded_names_are_randomised_and_pdf_checked_by_model(settings):
    n = Notice.objects.create(title_ne="क", title_en="a", published_date="2026-01-01")
    from content.models import NoticeAttachment
    att = NoticeAttachment(notice=n, file=SimpleUploadedFile("secret name.pdf", b"%PDF-1.4 bad"))
    att.full_clean()  # passes magic check
    att.save()
    assert "secret" not in att.file.name and att.file.name.endswith(".pdf")
    bad = NoticeAttachment(notice=n, file=SimpleUploadedFile("x.pdf", b"nope"))
    with pytest.raises(ValidationError):
        bad.full_clean()


# --- sample data ---------------------------------------------------------------------


@pytest.mark.django_db(transaction=True)
def test_banner_flag_and_delete_command(client, settings):
    assert has_sample_content() is False
    call_command("seed_sample_data", verbosity=0)
    assert client.get("/api/v1/site-settings/").json()["has_sample_content"] is True
    media = Path(settings.MEDIA_ROOT)
    assert any(media.rglob("*.jpg")) and any(media.rglob("*.pdf"))

    # Real content alongside the sample content must survive.
    real = Notice.objects.create(title_ne="वास्तविक", title_en="Real", published_date="2026-01-01")
    call_command("delete_sample_data", yes=True, verbosity=0)
    assert has_sample_content() is False
    assert client.get("/api/v1/site-settings/").json()["has_sample_content"] is False
    assert list(Notice.objects.all()) == [real]
    assert Photo.objects.count() == 0
    assert not any(media.rglob("*.jpg")) and not any(media.rglob("*.pdf"))


@pytest.mark.django_db
def test_banner_ignores_unpublished_sample(client):
    call_command("seed_sample_data", verbosity=0)
    from django.apps import apps
    from core.models import ContentModel
    for model in apps.get_models():
        if issubclass(model, ContentModel) and any(f.name == "is_published" for f in model._meta.fields):
            model.objects.update(is_published=False)
    # remaining sample rows are the always-public child/singleton rows; clearing them too:
    for model in apps.get_models():
        if issubclass(model, ContentModel) and not any(f.name == "is_published" for f in model._meta.fields):
            model.objects.all().delete()
    assert has_sample_content() is False


@pytest.mark.django_db
def test_seed_marks_everything_sample_and_is_repeatable():
    call_command("seed_sample_data", verbosity=0)
    call_command("seed_sample_data", verbosity=0)
    assert Notice.objects.filter(is_sample=False).count() == 0
    assert Notice.objects.count() == 3
    assert SiteSettings.get_solo().is_sample


@pytest.mark.django_db
def test_edited_singletons_not_overwritten_by_seed():
    ss = SiteSettings.get_solo()
    ss.intro_ne = "वास्तविक परिचय"
    ss.save()
    call_command("seed_sample_data", verbosity=0)
    ss.refresh_from_db()
    assert ss.intro_ne == "वास्तविक परिचय" and ss.is_sample is False


# --- revalidation ------------------------------------------------------------------------


@pytest.mark.django_db
def test_saving_content_schedules_revalidation(django_capture_on_commit_callbacks):
    with mock.patch.object(revalidate, "schedule") as sched:
        with django_capture_on_commit_callbacks(execute=True):
            Notice.objects.create(title_ne="तत्काल", title_en="Urgent", published_date="2026-01-01")
    tags = sched.call_args[0][0]
    assert {"notices", "home", "settings", "sitemap"} <= set(tags)


def test_revalidate_post_sends_secret_header():
    with mock.patch("urllib.request.urlopen") as urlopen:
        revalidate._post(["notices", "home"])
    req = urlopen.call_args[0][0]
    assert req.get_header("X-revalidate-secret") == "test-revalidate-secret"
    assert json.loads(req.data) == {"tags": ["notices", "home"]}


def test_revalidate_failure_is_swallowed():
    with mock.patch("urllib.request.urlopen", side_effect=OSError("down")):
        revalidate._post(["notices"])  # must not raise


def test_revalidate_disabled_without_secret(settings):
    settings.REVALIDATE_SECRET = ""
    with mock.patch("threading.Timer") as timer:
        revalidate.schedule({"notices"})
    timer.assert_not_called()


# --- admin -----------------------------------------------------------------------------------


@pytest.mark.django_db
def test_editor_group_has_content_perms_but_no_user_management():
    perms = set(Group.objects.get(name="Content Editors").permissions.values_list("codename", flat=True))
    assert {"add_notice", "change_event", "delete_album", "change_sitesettings", "view_contactmessage"} <= perms
    assert not any("user" in p or "group" in p or "permission" in p for p in perms)
    assert "delete_contactmessage" not in perms


@pytest.mark.django_db
def test_every_admin_page_loads(admin_client_):
    from django.contrib import admin
    from django.urls import reverse

    call_command("seed_sample_data", verbosity=0)
    for model in admin.site._registry:
        meta = model._meta
        if meta.app_label not in {"core", "organisation", "content", "transparency", "temple"}:
            continue
        for view in ("changelist", "add"):
            resp = admin_client_.get(reverse(f"admin:{meta.app_label}_{meta.model_name}_{view}"), follow=True)
            assert resp.status_code in (200, 403), (model, view, resp.status_code)
        obj = model.objects.first()
        if obj:
            resp = admin_client_.get(reverse(f"admin:{meta.app_label}_{meta.model_name}_change", args=[obj.pk]))
            assert resp.status_code == 200, model


@pytest.mark.django_db
def test_markdown_preview_endpoint(admin_client_):
    from django.test import Client

    resp = admin_client_.post("/admin/markdown-preview/", {"text": "a\nb <script>x</script>"})
    html = resp.json()["html"]
    assert "<br" in html and "<script" not in html
    assert Client().post("/admin/markdown-preview/", {"text": "x"}).status_code == 302  # not staff -> login


@pytest.mark.django_db
def test_singleton_cannot_be_duplicated():
    a = SiteSettings.get_solo()
    b = SiteSettings(name_ne="दोस्रो")
    b.save()
    assert SiteSettings.objects.count() == 1 and a.pk == b.pk == 1
