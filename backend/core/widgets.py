from django import forms
from django.urls import reverse


class MarkdownWidget(forms.Textarea):
    """Textarea enhanced with a simple toolbar and preview (see core/static/core/markdown_editor.js)."""

    class Media:
        css = {"all": ("core/markdown_editor.css",)}
        js = ("core/markdown_editor.js",)

    def __init__(self, attrs=None):
        defaults = {"rows": 8, "class": "md-source", "style": "width: 100%; max-width: 60rem;"}
        defaults.update(attrs or {})
        super().__init__(defaults)

    def get_context(self, name, value, attrs):
        attrs = dict(attrs or {})
        attrs["data-preview-url"] = reverse("markdown_preview")
        return super().get_context(name, value, attrs)
