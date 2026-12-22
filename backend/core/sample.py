"""Helpers for the 'sample content' banner and for deleting sample data."""

from django.apps import apps
from django.db import models, transaction

from .models import ContentModel


def _sample_models():
    return [m for m in apps.get_models() if issubclass(m, ContentModel) and not m._meta.abstract]


def has_sample_content() -> bool:
    """True while any *published* sample record exists (top-level content only)."""
    for model in _sample_models():
        qs = model.objects.filter(is_sample=True)
        if any(f.name == "is_published" for f in model._meta.fields):
            qs = qs.filter(is_published=True)
        elif any(isinstance(f, models.ForeignKey) for f in model._meta.fields if f.name in ("notice", "album")):
            continue  # child rows: parents already cover this
        if qs.exists():
            return True
    return False


@transaction.atomic
def delete_sample_data() -> dict[str, int]:
    """Delete every record flagged is_sample. Uploaded sample files are removed by signals."""
    deleted = {}
    for model in _sample_models():
        count = model.objects.filter(is_sample=True).count()
        if count:
            model.objects.filter(is_sample=True).delete()
            deleted[model._meta.label] = count
    return deleted
