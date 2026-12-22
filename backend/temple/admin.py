from django.contrib import admin

from core.admin import BaseAdmin, SingletonAdmin

from .models import Deity, Temple


@admin.register(Temple)
class TempleAdmin(SingletonAdmin):
    fieldsets = [
        ("History", {"fields": ["history_ne", "history_en", "image"]}),
        ("Visiting information", {"fields": [
            ("darshan_hours_ne", "darshan_hours_en"), "visiting_info_ne", "visiting_info_en",
            "etiquette_ne", "etiquette_en",
        ]}),
    ]


@admin.register(Deity)
class DeityAdmin(BaseAdmin):
    list_display = ("name_ne", "order", "is_published")
    list_editable = ("order", "is_published")
    fieldsets = [
        ("Deity", {"fields": [("name_ne", "name_en"), "description_ne", "description_en", "image"]}),
        ("Display", {"fields": ["order", "is_published"]}),
    ]
