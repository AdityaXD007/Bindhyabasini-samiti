from django.apps import AppConfig
from django.db.models.signals import post_migrate

EDITOR_GROUP = "Content Editors"
CONTENT_APPS = {"core", "organisation", "content", "transparency", "temple"}


def ensure_editor_group(sender, **kwargs):
    """Create/refresh a group that can edit website content but not manage users."""
    if sender.label not in CONTENT_APPS:
        return
    from django.contrib.auth.models import Group, Permission

    group, _ = Group.objects.get_or_create(name=EDITOR_GROUP)
    perms = []
    for model in sender.get_models():
        name = model._meta.model_name
        actions = ["view", "change"] if name == "contactmessage" else ["view", "add", "change", "delete"]
        perms += [f"{a}_{name}" for a in actions]
    group.permissions.add(*Permission.objects.filter(content_type__app_label=sender.label, codename__in=perms))


class CoreConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "core"

    def ready(self):
        from . import signals  # noqa: F401

        post_migrate.connect(ensure_editor_group)
