from django.contrib import admin, messages
from django.utils.safestring import mark_safe

from .dates import bs_iso
from .models import ContactMessage, SiteSettings


def bs_column(field, label):
    """List column that shows a stored AD date as BS."""

    def column(self, obj):
        return bs_iso(getattr(obj, field)) or "—"

    column.short_description = label
    column.admin_order_field = field
    return column


class BaseAdmin(admin.ModelAdmin):
    save_on_top = True
    actions = ["mark_as_real"]

    def get_list_display(self, request):
        return (*super().get_list_display(request), "sample_badge")

    @admin.display(description="Sample?")
    def sample_badge(self, obj):
        if getattr(obj, "is_sample", False):
            return mark_safe('<b style="color:#b45309">SAMPLE</b>')
        return ""

    @admin.action(description="Mark selected as real content (remove SAMPLE label)")
    def mark_as_real(self, request, queryset):
        updated = queryset.update(is_sample=False)
        self.message_user(request, f"{updated} item(s) are no longer marked as sample.", messages.SUCCESS)


class SingletonAdmin(BaseAdmin):
    """Only one record exists; the list page jumps straight to it."""

    def has_add_permission(self, request):
        return not self.model.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        from django.shortcuts import redirect
        from django.urls import reverse

        obj = self.model.get_solo()
        opts = self.model._meta
        return redirect(reverse(f"admin:{opts.app_label}_{opts.model_name}_change", args=[obj.pk]))


@admin.register(SiteSettings)
class SiteSettingsAdmin(SingletonAdmin):
    fieldsets = [
        ("Name", {"fields": [("name_ne", "name_en"), ("tagline_ne", "tagline_en"), "logo"]}),
        ("Home page", {"fields": ["hero_image", "intro_image", "intro_ne", "intro_en"]}),
        ("Contact details", {"fields": [
            ("address_ne", "address_en"), "phone", "email", ("office_hours_ne", "office_hours_en"),
        ]}),
        ("Map", {"fields": ["map_embed_url", ("map_latitude", "map_longitude")]}),
        ("Social links", {"fields": ["facebook_url", "youtube_url"]}),
        ("Footer and search engines", {"fields": [
            ("footer_text_ne", "footer_text_en"), "meta_description_ne", "meta_description_en",
        ]}),
    ]


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("created_at", "name", "subject", "email", "phone", "is_read")
    list_filter = ("is_read", "created_at")
    list_editable = ("is_read",)
    search_fields = ("name", "email", "phone", "subject", "message")
    date_hierarchy = "created_at"
    readonly_fields = ("name", "email", "phone", "subject", "message", "created_at")
    fields = ("created_at", "name", "email", "phone", "subject", "message", "is_read", "staff_note")

    def has_add_permission(self, request):
        return False
