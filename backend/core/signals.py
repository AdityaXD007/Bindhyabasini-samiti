"""Signals: frontend revalidation and cleanup of deleted uploads."""

from django.db import models, transaction
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from . import revalidate
from .models import ContentModel


@receiver([post_save, post_delete])
def content_changed(sender, **kwargs):
    if not (isinstance(sender, type) and issubclass(sender, ContentModel)):
        return
    tags = {sender.api_tag, "home", "settings", "sitemap"} - {""}
    transaction.on_commit(lambda: revalidate.schedule(tags))


@receiver(post_delete)
def delete_files(sender, instance, **kwargs):
    if not (isinstance(sender, type) and issubclass(sender, ContentModel)):
        return
    for field in sender._meta.get_fields():
        if isinstance(field, models.FileField):
            f = getattr(instance, field.name, None)
            if f and f.name:
                name, storage = f.name, f.storage
                transaction.on_commit(lambda n=name, s=storage: s.delete(n))
