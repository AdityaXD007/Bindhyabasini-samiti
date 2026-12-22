import datetime

import pytest
from django.core.exceptions import ValidationError

from content.models import Event, Notice
from core.dates import bs_iso, parse_bs
from core.fields import BSDateFormField


def test_bs_to_ad_known_value():
    # 2083-09-06 BS is 2026-12-21 AD
    assert parse_bs("2083-09-06") == datetime.date(2026, 12, 21)
    assert bs_iso(datetime.date(2026, 12, 21)) == "2083-09-06"


def test_devanagari_digits_and_separators():
    assert parse_bs("२०८३/०९/०६") == datetime.date(2026, 12, 21)
    assert parse_bs("2083.9.6") == datetime.date(2026, 12, 21)


@pytest.mark.parametrize("bad", ["2083-13-01", "2083-09-40", "hello", "2083-09", "", "20830906"])
def test_invalid_bs_rejected(bad):
    with pytest.raises(ValueError):
        parse_bs(bad)


def test_form_field_error_message():
    field = BSDateFormField(required=True)
    with pytest.raises(ValidationError):
        field.clean("2083-02-45")
    assert field.clean("2083-09-06") == datetime.date(2026, 12, 21)
    assert field.prepare_value(datetime.date(2026, 12, 21)) == "2083-09-06"


@pytest.mark.django_db
def test_admin_saves_bs_input_as_ad(admin_client_):
    resp = admin_client_.post("/admin/content/notice/add/", {
        "title_ne": "सूचना", "title_en": "", "category": "notice", "published_date": "2083-09-06",
        "body_ne": "", "body_en": "", "is_published": "on", "slug": "",
        "attachments-TOTAL_FORMS": 0, "attachments-INITIAL_FORMS": 0,
        "attachments-MIN_NUM_FORMS": 0, "attachments-MAX_NUM_FORMS": 1000,
    })
    assert resp.status_code == 302, resp.content.decode()[:2000]
    notice = Notice.objects.get()
    assert notice.published_date == datetime.date(2026, 12, 21)
    # and the edit form shows BS again
    page = admin_client_.get(f"/admin/content/notice/{notice.pk}/change/").content.decode()
    assert 'value="2083-09-06"' in page


@pytest.mark.django_db
def test_admin_rejects_bad_bs(admin_client_):
    resp = admin_client_.post("/admin/content/event/add/", {
        "title_ne": "x", "start_date": "2083-14-01", "is_published": "on",
    })
    assert resp.status_code == 200
    assert b"valid Bikram Sambat date" in resp.content
    assert Event.objects.count() == 0
