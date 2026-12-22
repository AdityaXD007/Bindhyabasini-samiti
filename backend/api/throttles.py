import hashlib
import hmac

from django.conf import settings
from rest_framework.throttling import BaseThrottle, SimpleRateThrottle


def client_ip(request) -> str:
    """Visitor IP. Honours X-Forwarded-For only as configured by NUM_PROXIES (see settings)."""
    return BaseThrottle().get_ident(request)


def ip_fingerprint(ip: str) -> str:
    return hmac.new(settings.SECRET_KEY.encode(), ip.encode(), hashlib.sha256).hexdigest()


class ContactThrottle(SimpleRateThrottle):
    scope = "contact"

    def get_cache_key(self, request, view):
        return self.cache_format % {"scope": self.scope, "ident": client_ip(request)}
