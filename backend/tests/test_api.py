import datetime

import pytest
from django.core.management import call_command
from django.utils import timezone

from content.models import Event, Notice


@pytest.fixture
def seeded(db):
    call_command("seed_sample_data", verbosity=0)


ENDPOINTS = [
    "home", "site-settings", "about", "temple", "sitemap", "committee-members", "activities", "events",
    "notices", "albums", "transparency", "donation-summaries",
]


@pytest.mark.parametrize("name", ENDPOINTS)
def test_endpoints_ok_when_empty(api, db, name):
    assert api.get(f"/api/v1/{name}/").status_code == 200


@pytest.mark.parametrize("name", ["committee-members", "activities", "events", "notices", "albums", "transparency", "donation-summaries"])
def test_lists_are_paginated(api, seeded, name):
    data = api.get(f"/api/v1/{name}/").json()
    assert set(["count", "next", "previous", "results"]) <= set(data)
    assert data["count"] >= 1


def test_pagination_page_size(api, db):
    for i in range(15):
        Notice.objects.create(title_ne=f"n{i}", title_en=f"N {i}", published_date=datetime.date(2026, 1, 1))
    page1 = api.get("/api/v1/notices/").json()
    assert len(page1["results"]) == 12 and page1["next"]
    assert len(api.get("/api/v1/notices/?page=2").json()["results"]) == 3
    assert len(api.get("/api/v1/notices/?page_size=5").json()["results"]) == 5


def test_unpublished_hidden(api, db):
    n = Notice.objects.create(title_ne="गोप्य", title_en="hidden", is_published=False,
                              published_date=datetime.date(2026, 1, 1))
    assert api.get("/api/v1/notices/").json()["count"] == 0
    assert api.get(f"/api/v1/notices/{n.slug}/").status_code == 404


def test_public_api_is_read_only(api, db):
    for url in ("/api/v1/notices/", "/api/v1/events/", "/api/v1/site-settings/", "/api/v1/home/"):
        assert api.post(url, {}).status_code == 405
        assert api.delete(url).status_code == 405
        assert api.put(url, {}, content_type="application/json").status_code == 405


def test_notice_has_html_bs_date_and_attachments(api, seeded):
    first = api.get("/api/v1/notices/").json()["results"][0]
    assert first["is_pinned"] is True
    assert "published_date_bs" in first and len(first["published_date_bs"]) == 10
    assert first["attachments"] and first["attachments"][0]["file"].startswith("http")
    assert "body_ne" not in first  # list is light
    detail = api.get(f"/api/v1/notices/{first['slug']}/").json()
    assert "<br" in detail["body_en"]  # single line break preserved


def test_event_filters(api, seeded):
    today = timezone.localdate()
    upcoming = api.get("/api/v1/events/?upcoming=true").json()["results"]
    past = api.get("/api/v1/events/?past=true").json()["results"]
    assert upcoming and past
    assert all((e["end_date"] or e["start_date"]) >= today.isoformat() for e in upcoming)
    assert all((e["end_date"] or e["start_date"]) < today.isoformat() for e in past)
    nav = api.get("/api/v1/events/?navadurga=true").json()["results"]
    assert [e["title_en"] for e in nav] == ["Navadurga Mahotsav"]
    assert upcoming == sorted(upcoming, key=lambda e: e["start_date"])


def test_home_aggregate(api, seeded):
    data = api.get("/api/v1/home/").json()
    assert data["latest_notices"] and data["upcoming_events"] and data["featured_activities"] and data["recent_albums"]
    assert data["navadurga_event"]["is_navadurga"] is True
    assert data["settings"]["name_en"].startswith("Bindhyabasini")
    assert "intro_image" in data["settings"]


def test_about_and_temple_shapes(api, seeded):
    about = api.get("/api/v1/about/").json()
    assert about["page"]["formed_year_bs"] == 2043 and about["objectives"] and about["milestones"]
    temple = api.get("/api/v1/temple/").json()
    assert temple["deities"] and "history_ne" in temple["temple"]


def test_committee_order_and_photo(api, seeded):
    rows = api.get("/api/v1/committee-members/?page_size=100").json()["results"]
    orders = [r["display_order"] for r in rows]
    assert orders == sorted(orders)
    assert rows[0]["photo"].startswith("http")


def test_album_detail_has_photos(api, seeded):
    first = api.get("/api/v1/albums/").json()["results"][0]
    assert "photos" not in first and first["photo_count"] == 4 and first["cover_image"]
    detail = api.get(f"/api/v1/albums/{first['slug']}/").json()
    assert len(detail["photos"]) == 4


def test_transparency_filter(api, seeded):
    annual = api.get("/api/v1/transparency/?type=annual").json()["results"]
    assert len(annual) == 1 and annual[0]["doc_type"] == "annual" and annual[0]["size_bytes"] > 0
    assert api.get("/api/v1/transparency/?fiscal_year=1999/00").json()["count"] == 0


def test_no_internal_fields_leak(api, seeded):
    row = api.get("/api/v1/notices/").json()["results"][0]
    for key in ("is_sample", "is_published", "created_at", "updated_at"):
        assert key not in row


def test_cors_only_for_frontend(api, db):
    ok = api.get("/api/v1/home/", HTTP_ORIGIN="http://localhost:3000")
    assert ok["access-control-allow-origin"] == "http://localhost:3000"
    bad = api.get("/api/v1/home/", HTTP_ORIGIN="https://evil.example")
    assert "access-control-allow-origin" not in bad


def test_schema_available(api, db):
    assert api.get("/api/schema/").status_code == 200
