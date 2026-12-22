"""Ask the Next.js frontend to drop cached pages after content changes.

Calls are debounced and sent from a background thread so the admin never waits
on (or fails because of) the frontend. The 5-minute ISR on the frontend remains
the safety net.
"""

import json
import logging
import threading
import urllib.request

from django.conf import settings

logger = logging.getLogger(__name__)

DEBOUNCE_SECONDS = 0.5
_lock = threading.Lock()
_tags: set[str] = set()
_timer: threading.Timer | None = None


def schedule(tags):
    global _timer
    if not (settings.REVALIDATE_URL and settings.REVALIDATE_SECRET):
        return
    with _lock:
        _tags.update(tags)
        if _timer is None:
            _timer = threading.Timer(DEBOUNCE_SECONDS, _run)
            _timer.daemon = True
            _timer.start()


def _run():
    global _timer
    with _lock:
        tags = sorted(_tags)
        _tags.clear()
        _timer = None
    _post(tags)


def _post(tags):
    request = urllib.request.Request(
        settings.REVALIDATE_URL,
        data=json.dumps({"tags": tags}).encode(),
        headers={"Content-Type": "application/json", "x-revalidate-secret": settings.REVALIDATE_SECRET},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=5):  # noqa: S310 - URL comes from settings
            pass
    except Exception as exc:  # never break saving content
        logger.warning("Frontend revalidation failed (%s); ISR will catch up.", exc)
