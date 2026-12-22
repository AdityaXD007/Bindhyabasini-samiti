from django.contrib import admin

from core.admin import BaseAdmin, SingletonAdmin, bs_column

from .models import AboutPage, CommitteeMember, HistoryMilestone, Objective


@admin.register(AboutPage)
class AboutPageAdmin(SingletonAdmin):
    fields = ["formed_year_bs", "image", "history_ne", "history_en"]


@admin.register(Objective)
class ObjectiveAdmin(BaseAdmin):
    list_display = ("text_ne", "order")
    list_editable = ("order",)
    fields = ["text_ne", "text_en", "order"]


@admin.register(HistoryMilestone)
class HistoryMilestoneAdmin(BaseAdmin):
    list_display = ("year_bs", "title_ne")
    fields = ["year_bs", ("title_ne", "title_en"), "description_ne", "description_en"]


@admin.register(CommitteeMember)
class CommitteeMemberAdmin(BaseAdmin):
    list_display = ("name_ne", "position_ne", "tenure_start_bs", "tenure_end_bs", "is_current", "display_order", "is_published")
    list_editable = ("display_order", "is_current", "is_published")
    list_filter = ("is_current", "is_published")
    search_fields = ("name_ne", "name_en", "position_ne", "position_en")
    tenure_start_bs = bs_column("tenure_start", "Tenure start (BS)")
    tenure_end_bs = bs_column("tenure_end", "Tenure end (BS)")
    fieldsets = [
        ("Person", {"fields": [("name_ne", "name_en"), ("position_ne", "position_en"), "photo"]}),
        ("Tenure", {"fields": [("tenure_start", "tenure_end"), "is_current"]}),
        ("Biography (optional)", {"fields": ["bio_ne", "bio_en"]}),
        ("Display", {"fields": ["display_order", "is_published"]}),
    ]
