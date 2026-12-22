from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone

from core.fields import BSDateField, UploadTo, bi_char, bi_md
from core.models import ContentModel, PublishableModel, SluggedModel
from core.validators import validate_image, validate_pdf


class Activity(SluggedModel, PublishableModel):
    api_tag = "activities"
    slug_prefix = "activity"

    class Category(models.TextChoices):
        SOCIAL = "social", "Social service"
        RELIGIOUS = "religious", "Religious & cultural"
        DEVELOPMENT = "development", "Area development"
        OTHER = "other", "Other"

    title_ne, title_en = bi_char("Title", 200)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.SOCIAL)
    summary_ne, summary_en = bi_char("Short summary", 300, required=False)
    body_ne, body_en = bi_md("Details")
    image = models.ImageField(upload_to=UploadTo("activities"), blank=True, validators=[validate_image])
    is_featured = models.BooleanField("Show on home page", default=False)
    display_order = models.PositiveIntegerField(default=0, help_text="Smaller numbers appear first.")

    class Meta:
        ordering = ["display_order", "-id"]
        verbose_name_plural = "Activities"

    def __str__(self):
        return self.title_ne


class Event(SluggedModel, PublishableModel):
    api_tag = "events"
    slug_prefix = "event"

    title_ne, title_en = bi_char("Title", 200)
    description_ne, description_en = bi_md("Description")
    start_date = BSDateField("Start date")
    end_date = BSDateField("End date", null=True, blank=True, help_text="Leave blank for a one-day event.")
    venue_ne, venue_en = bi_char("Venue", 200, required=False)
    image = models.ImageField(upload_to=UploadTo("events"), blank=True, validators=[validate_image])
    is_featured = models.BooleanField("Show on home page", default=True)
    is_navadurga = models.BooleanField(
        "Navadurga Mahotsav", default=False, help_text="Tick for the Navadurga Mahotsav held during Dashain."
    )

    class Meta:
        ordering = ["-start_date", "-id"]

    def __str__(self):
        return self.title_ne

    def clean(self):
        if self.end_date and self.start_date and self.end_date < self.start_date:
            raise ValidationError({"end_date": "End date cannot be before the start date."})

    @property
    def is_upcoming(self):
        return (self.end_date or self.start_date) >= timezone.localdate()


class Notice(SluggedModel, PublishableModel):
    api_tag = "notices"
    slug_prefix = "notice"

    class Category(models.TextChoices):
        NOTICE = "notice", "Notice"
        NEWS = "news", "News"

    title_ne, title_en = bi_char("Title", 250)
    category = models.CharField(max_length=10, choices=Category.choices, default=Category.NOTICE)
    body_ne, body_en = bi_md("Text")
    published_date = BSDateField("Date", default=timezone.localdate)
    is_pinned = models.BooleanField("Pin to top", default=False, help_text="Pinned items stay first in lists.")

    class Meta:
        ordering = ["-is_pinned", "-published_date", "-id"]

    def __str__(self):
        return self.title_ne


class NoticeAttachment(ContentModel):
    api_tag = "notices"

    notice = models.ForeignKey(Notice, related_name="attachments", on_delete=models.CASCADE)
    file = models.FileField("PDF file", upload_to=UploadTo("notices"), validators=[validate_pdf])
    label_ne, label_en = bi_char("Label", 150, required=False, help_text="e.g. name of the document.")

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return self.label_ne or self.file.name


class Album(SluggedModel, PublishableModel):
    api_tag = "albums"
    slug_prefix = "album"

    title_ne, title_en = bi_char("Title", 200)
    description_ne, description_en = bi_md("Description")
    cover = models.ImageField(
        upload_to=UploadTo("albums"), blank=True, validators=[validate_image],
        help_text="Optional. The first photo is used if empty.",
    )
    event = models.ForeignKey(Event, null=True, blank=True, on_delete=models.SET_NULL, related_name="albums")
    date = BSDateField("Date", null=True, blank=True)

    class Meta:
        ordering = ["-date", "-id"]

    def __str__(self):
        return self.title_ne


class Photo(ContentModel):
    api_tag = "albums"

    album = models.ForeignKey(Album, related_name="photos", on_delete=models.CASCADE)
    image = models.ImageField(upload_to=UploadTo("gallery"), validators=[validate_image])
    caption_ne, caption_en = bi_char("Caption", 250, required=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.caption_ne or f"Photo {self.pk}"
