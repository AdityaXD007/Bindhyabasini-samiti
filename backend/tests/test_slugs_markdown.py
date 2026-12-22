import datetime

import pytest

from content.models import Activity, Notice
from core.markdown_utils import render_markdown


def make_notice(**kw):
    kw.setdefault("published_date", datetime.date(2026, 1, 1))
    return Notice.objects.create(**kw)


@pytest.mark.django_db
def test_slug_from_english_title():
    assert make_notice(title_ne="सूचना", title_en="Annual General Meeting").slug == "annual-general-meeting"


@pytest.mark.django_db
def test_duplicate_english_titles_get_suffix():
    a = make_notice(title_ne="क", title_en="Same title")
    b = make_notice(title_ne="ख", title_en="Same title")
    assert (a.slug, b.slug) == ("same-title", "same-title-2")


@pytest.mark.django_db
def test_nepali_only_title_uses_id_fallback():
    a = make_notice(title_ne="बैठकको सूचना")
    b = make_notice(title_ne="अर्को सूचना")
    assert a.slug == f"notice-{a.pk}" and b.slug == f"notice-{b.pk}"
    a.refresh_from_db()
    assert a.slug == f"notice-{a.pk}"
    assert a.slug != b.slug


@pytest.mark.django_db
def test_slug_never_empty_for_symbol_only_english_title():
    a = Activity.objects.create(title_ne="सेवा", title_en="!!!")
    assert a.slug == f"activity-{a.pk}"


@pytest.mark.django_db
def test_existing_slug_is_kept_on_edit():
    a = make_notice(title_ne="क", title_en="First")
    a.title_en = "Changed"
    a.save()
    assert a.slug == "first"


def test_markdown_preserves_single_line_breaks():
    html = render_markdown("line one\nline two")
    assert "<br" in html and "line one" in html and "line two" in html


def test_markdown_sanitised():
    html = render_markdown(
        "<script>alert(1)</script><img src=x onerror=alert(1)>[bad](javascript:alert(1)) [ok](https://example.org)"
    )
    assert "<script" not in html and "onerror" not in html and "<img" not in html
    assert "javascript:" not in html
    assert 'href="https://example.org"' in html
    assert "noopener" in html


def test_markdown_empty():
    assert render_markdown("") == "" and render_markdown(None) == ""
