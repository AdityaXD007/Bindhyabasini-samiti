import pytest

from core.models import ContactMessage

URL = "/api/v1/contact/"
GOOD = {"name": "Ram Sharma", "email": "ram@example.com", "message": "Hello, a question about events."}


def post(client, data=None, ip="10.0.0.1", **extra):
    return client.post(URL, data or GOOD, content_type="application/json", REMOTE_ADDR=ip, **extra)


@pytest.mark.django_db
def test_valid_message_saved(client):
    resp = post(client)
    assert resp.status_code == 201
    msg = ContactMessage.objects.get()
    assert msg.name == "Ram Sharma" and len(msg.ip_hash) == 64 and "10.0.0.1" not in msg.ip_hash


@pytest.mark.django_db
@pytest.mark.parametrize("patch,field", [
    ({"name": "R"}, "name"),
    ({"message": "short"}, "message"),
    ({"email": "not-an-email"}, "email"),
    ({"phone": "abc", "email": ""}, "phone"),
    ({"email": "", "phone": ""}, "email"),
    ({"message": "x" * 3001}, "message"),
])
def test_validation_errors(client, patch, field):
    resp = post(client, {**GOOD, **patch})
    assert resp.status_code == 400 and field in resp.json()
    assert ContactMessage.objects.count() == 0


@pytest.mark.django_db
def test_phone_only_is_accepted(client):
    assert post(client, {"name": "Sita", "phone": "९८०००००००", "message": "Please call me back."}).status_code == 201


@pytest.mark.django_db
def test_honeypot_discards_silently(client):
    assert post(client, {**GOOD, "website": "http://spam.example"}).status_code == 201
    assert ContactMessage.objects.count() == 0


@pytest.mark.django_db
def test_rate_limited_after_five(client):
    assert [post(client).status_code for _ in range(5)] == [201] * 5
    blocked = post(client)
    assert blocked.status_code == 429 and "Retry-After" in blocked
    assert post(client, ip="10.0.0.2").status_code == 201  # other visitors unaffected


@pytest.mark.django_db
def test_spoofed_forwarded_for_ignored_by_default(client):
    # NUM_PROXIES=0: the header must not let an attacker dodge the limit.
    codes = [post(client, HTTP_X_FORWARDED_FOR=f"1.2.3.{i}").status_code for i in range(6)]
    assert codes == [201] * 5 + [429]


@pytest.mark.django_db
def test_real_ip_behind_one_proxy(client, settings):
    settings.REST_FRAMEWORK = {**settings.REST_FRAMEWORK, "NUM_PROXIES": 1}
    # The proxy appends the real client address last; anything before it is attacker-controlled.
    codes = [
        post(client, ip="172.16.0.1", HTTP_X_FORWARDED_FOR=f"6.6.6.{i}, 203.0.113.7").status_code for i in range(6)
    ]
    assert codes == [201] * 5 + [429]  # all counted against 203.0.113.7
    other = post(client, ip="172.16.0.1", HTTP_X_FORWARDED_FOR="6.6.6.9, 203.0.113.8")
    assert other.status_code == 201  # a different real visitor behind the same proxy


@pytest.mark.django_db
def test_get_not_allowed(client):
    assert client.get(URL).status_code == 405


@pytest.mark.django_db
def test_cors_preflight(client):
    r = client.options(URL, HTTP_ORIGIN='http://localhost:3000', HTTP_ACCESS_CONTROL_REQUEST_METHOD='POST')
    assert r['access-control-allow-origin'] == 'http://localhost:3000'
    bad = client.options(URL, HTTP_ORIGIN='https://evil.example', HTTP_ACCESS_CONTROL_REQUEST_METHOD='POST')
    assert 'access-control-allow-origin' not in bad

