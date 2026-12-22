from django.contrib import admin

from core.admin import BaseAdmin, bs_column

from .models import DonationSummary, TransparencyDocument


@admin.register(TransparencyDocument)
class TransparencyDocumentAdmin(BaseAdmin):
    list_display = ("title_ne", "doc_type", "fiscal_year", "date_bs", "is_published")
    list_filter = ("doc_type", "fiscal_year", "is_published")
    search_fields = ("title_ne", "title_en")
    date_bs = bs_column("published_date", "Date (BS)")
    fieldsets = [
        ("Document", {"fields": ["doc_type", "fiscal_year", ("title_ne", "title_en"), "file", "published_date"]}),
        ("Description (optional)", {"fields": ["description_ne", "description_en"]}),
        ("Display", {"fields": ["is_published"]}),
    ]


@admin.register(DonationSummary)
class DonationSummaryAdmin(BaseAdmin):
    list_display = ("title_ne", "fiscal_year", "total_amount", "is_published")
    list_filter = ("fiscal_year", "is_published")
    fieldsets = [
        ("Summary", {"fields": ["fiscal_year", ("title_ne", "title_en"), "total_amount", "file"]}),
        ("Description (optional)", {"fields": ["description_ne", "description_en"]}),
        ("Display", {"fields": ["is_published"]}),
    ]
