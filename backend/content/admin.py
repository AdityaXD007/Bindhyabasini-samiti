from django.contrib import admin

from core.admin import BaseAdmin, bs_column

from .models import Activity, Album, Event, Notice, NoticeAttachment, Photo


@admin.register(Activity)
class ActivityAdmin(BaseAdmin):
    list_display = ("title_ne", "category", "is_featured", "display_order", "is_published")
    list_editable = ("display_order", "is_featured", "is_published")
    list_filter = ("category", "is_featured", "is_published")
    search_fields = ("title_ne", "title_en")
    fieldsets = [
        ("Title", {"fields": [("title_ne", "title_en"), "category", ("summary_ne", "summary_en")]}),
        ("Details", {"fields": ["body_ne", "body_en", "image"]}),
        ("Display", {"fields": ["is_featured", "display_order", "is_published", "slug"]}),
    ]


@admin.register(Event)
class EventAdmin(BaseAdmin):
    list_display = ("title_ne", "start_bs", "end_bs", "is_navadurga", "is_featured", "is_published")
    list_filter = ("is_navadurga", "is_featured", "is_published")
    search_fields = ("title_ne", "title_en")
    date_hierarchy = "start_date"
    start_bs = bs_column("start_date", "Start (BS)")
    end_bs = bs_column("end_date", "End (BS)")
    fieldsets = [
        ("Title", {"fields": [("title_ne", "title_en"), "is_navadurga"]}),
        ("When and where", {"fields": [("start_date", "end_date"), ("venue_ne", "venue_en")]}),
        ("Details", {"fields": ["description_ne", "description_en", "image"]}),
        ("Display", {"fields": ["is_featured", "is_published", "slug"]}),
    ]


class NoticeAttachmentInline(admin.TabularInline):
    model = NoticeAttachment
    extra = 1
    fields = ("file", "label_ne", "label_en")


@admin.register(Notice)
class NoticeAdmin(BaseAdmin):
    list_display = ("title_ne", "category", "date_bs", "is_pinned", "is_published")
    list_editable = ("is_pinned", "is_published")
    list_filter = ("category", "is_pinned", "is_published")
    search_fields = ("title_ne", "title_en", "body_ne", "body_en")
    inlines = [NoticeAttachmentInline]
    date_bs = bs_column("published_date", "Date (BS)")
    fieldsets = [
        ("Title", {"fields": [("title_ne", "title_en"), "category", "published_date"]}),
        ("Text", {"fields": ["body_ne", "body_en"]}),
        ("Display", {"fields": ["is_pinned", "is_published", "slug"]}),
    ]


class PhotoInline(admin.TabularInline):
    model = Photo
    extra = 6
    fields = ("image", "caption_ne", "caption_en", "order")


@admin.register(Album)
class AlbumAdmin(BaseAdmin):
    list_display = ("title_ne", "date_bs", "photo_count", "is_published")
    list_filter = ("is_published",)
    search_fields = ("title_ne", "title_en")
    inlines = [PhotoInline]
    date_bs = bs_column("date", "Date (BS)")
    fieldsets = [
        ("Title", {"fields": [("title_ne", "title_en"), "date", "event"]}),
        ("Details", {"fields": ["description_ne", "description_en", "cover"]}),
        ("Display", {"fields": ["is_published", "slug"]}),
    ]

    @admin.display(description="Photos")
    def photo_count(self, obj):
        return obj.photos.count()
