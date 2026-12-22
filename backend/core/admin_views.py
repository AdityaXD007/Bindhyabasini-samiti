from django.contrib.admin.views.decorators import staff_member_required
from django.http import HttpResponse, JsonResponse
from django.views.decorators.http import require_POST

from .markdown_utils import render_markdown


@staff_member_required
@require_POST
def markdown_preview(request):
    """Render Markdown with the same sanitiser used by the public API."""
    text = request.POST.get("text", "")
    if len(text) > 100_000:
        return HttpResponse(status=413)
    return JsonResponse({"html": render_markdown(text)})
