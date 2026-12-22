import pytest
from django.core.cache import cache


@pytest.fixture(autouse=True)
def _isolate(settings, tmp_path):
    settings.MEDIA_ROOT = tmp_path / "media"
    settings.REVALIDATE_SECRET = "test-revalidate-secret"
    settings.REVALIDATE_URL = "http://frontend.test/api/revalidate"
    cache.clear()
    yield
    cache.clear()


@pytest.fixture
def api(client):
    return client


@pytest.fixture
def admin_client_(db, client, django_user_model):
    django_user_model.objects.create_superuser("boss", "boss@example.com", "pass-12345-xyz")
    client.login(username="boss", password="pass-12345-xyz")
    return client
