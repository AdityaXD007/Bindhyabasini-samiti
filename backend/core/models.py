import re
import uuid

from django.core.exceptions import ValidationError
from django.core.validators import RegexValidator
from django.db import models
from django.utils.text import slugify

from .fields import UploadTo, bi_char, bi_md, bi_text
from .validators import validate_image

# --- Abstract bases ---------------------------------------------------------------


class ContentModel(models.Model):
    """Base for every editable content type."""

    api_tag = ""  # which public API resource this affects (used for frontend revalidation)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    # Set only by the seed command. Drives the public "sample content" banner.
    is_sample = models.BooleanField(default=False, editable=False)

    class Meta:
        abstract = True


class PublishableModel(ContentModel):
    is_published = models.BooleanField(
        "Published", default=True, help_text="Untick to hide this from the public website without deleting it."
    )

    class Meta:
        abstract = True


class SluggedModel(models.Model):
    """Slug is built from the English title; falls back to '<prefix>-<id>' for Nepali-only titles."""

    slug = models.SlugField(
        max_length=80, unique=True, blank=True,
        help_text="Part of the web address. Leave blank to create it automatically.",
    )
    slug_source = "title_en"
    slug_prefix = "item"

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        needs_id_slug = False
        if not self.slug:
            base = slugify(getattr(self, self.slug_source, "") or "")[:60].strip("-")
            if base:
                candidate, n = base, 2
                while type(self).objects.filter(slug=candidate).exclude(pk=self.pk).exists():
                    candidate = f"{base}-{n}"
                    n += 1
                self.slug = candidate
            else:
                self.slug = f"tmp-{uuid.uuid4().hex[:12]}"
                needs_id_slug = True
        super().save(*args, **kwargs)
        if needs_id_slug:
            self.slug = f"{self.slug_prefix}-{self.pk}"
            type(self).objects.filter(pk=self.pk).update(slug=self.slug)


class SingletonModel(ContentModel):
    """Exactly one row, always pk=1."""

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        self.pk = 1
        if self._state.adding:  # a fresh instance replacing the existing single row
            existing = type(self).objects.filter(pk=1).first()
            if existing:
                self.created_at = existing.created_at
        super().save(*args, **kwargs)

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return self._meta.verbose_name.title()


# --- Site settings -----------------------------------------------------------------


class SiteSettings(SingletonModel):
    api_tag = "settings"

    name_ne, name_en = bi_char("Organisation name", 200)
    tagline_ne, tagline_en = bi_char("Tagline", 200, required=False)
    logo = models.ImageField(upload_to=UploadTo("site"), blank=True, validators=[validate_image])
    hero_image = models.ImageField(
        upload_to=UploadTo("site"), blank=True, validators=[validate_image],
        help_text="Large picture at the top of the home page. Landscape, at least 1600 px wide.",
    )
    intro_image = models.ImageField(
        upload_to=UploadTo("site"), blank=True, validators=[validate_image],
        help_text="Photo shown beside the short introduction on the home page.",
    )
    intro_ne, intro_en = bi_md("Short introduction (home page)")
    address_ne, address_en = bi_char("Address", 255)
    phone = models.CharField(max_length=40, blank=True, help_text="Leave blank until the real number is known.")
    email = models.EmailField(blank=True)
    office_hours_ne, office_hours_en = bi_char("Office hours", 200, required=False)
    map_latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    map_longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    map_embed_url = models.URLField(
        "Map embed URL", max_length=600, blank=True,
        help_text="Google Maps: Share > Embed a map > copy only the address inside src=\"...\".",
    )
    facebook_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    footer_text_ne, footer_text_en = bi_char("Footer text", 255, required=False)
    meta_description_ne, meta_description_en = bi_char(
        "Default search-engine description", 300, required=False,
        help_text="One or two sentences shown in Google results.",
    )

    class Meta:
        verbose_name = "Site settings"
        verbose_name_plural = "Site settings"

    def save(self, *args, **kwargs):
        if not self.name_ne:
            self.name_ne = "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति"
        if not self.name_en:
            self.name_en = "Bindhyabasini Religious Area Development Committee"
        if not self.address_ne:
            self.address_ne = "मिरुवा, पोखरा-२"
        if not self.address_en:
            self.address_en = "Miruwa, Pokhara-2"
        super().save(*args, **kwargs)

    def clean(self):
        for name in ("map_latitude", "map_longitude"):
            value = getattr(self, name)
            limit = 90 if name == "map_latitude" else 180
            if value is not None and abs(value) > limit:
                raise ValidationError({name: "Value is out of range."})


# --- Contact form submissions ----------------------------------------------------------

phone_validator = RegexValidator(
    re.compile(r"^[0-9०-९+\-\s()]{6,20}$"), "Enter a valid phone number (digits, spaces, + - ( ))."
)


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True, validators=[phone_validator])
    subject = models.CharField(max_length=150, blank=True)
    message = models.TextField(max_length=3000)
    created_at = models.DateTimeField(auto_now_add=True)
    ip_hash = models.CharField(max_length=64, blank=True, editable=False)
    is_read = models.BooleanField("Read", default=False)
    staff_note = models.TextField("Internal note", blank=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact message"

    def __str__(self):
        return f"{self.name} – {self.subject or self.message[:40]}"
