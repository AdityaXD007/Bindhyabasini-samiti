"""Custom model/form fields: BS-entered dates, Markdown text, bilingual helpers."""

import uuid
from pathlib import Path

from django import forms
from django.core.exceptions import ValidationError
from django.db import models
from django.utils.deconstruct import deconstructible

from .dates import bs_iso, parse_bs
from .widgets import MarkdownWidget

# --- BS date -------------------------------------------------------------------


class BSDateFormField(forms.Field):
    """Staff type a Bikram Sambat date (YYYY-MM-DD); the cleaned value is an AD date."""

    widget = forms.TextInput

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.widget.attrs.update(
            {"placeholder": "2083-09-06", "inputmode": "numeric", "autocomplete": "off", "size": 12}
        )

    def prepare_value(self, value):
        # Stored AD date -> shown as BS in the form.
        if hasattr(value, "year") and not isinstance(value, str):
            return bs_iso(value) or ""
        return value

    def to_python(self, value):
        if value in self.empty_values:
            return None
        try:
            return parse_bs(value)
        except (ValueError, TypeError, OverflowError):
            raise ValidationError(
                "Enter a valid Bikram Sambat date as YYYY-MM-DD, for example 2083-09-06.",
                code="invalid_bs_date",
            ) from None


class BSDateField(models.DateField):
    """Stores the AD date (sortable); the admin form accepts and shows BS."""

    description = "Date entered in Bikram Sambat, stored as Gregorian"

    def formfield(self, **kwargs):
        kwargs.pop("widget", None)  # ignore the admin's AD calendar widget
        kwargs.pop("form_class", None)
        defaults = {
            "form_class": BSDateFormField,
            "help_text": self.help_text or "Date in Bikram Sambat (BS), format YYYY-MM-DD, e.g. 2083-09-06.",
        }
        defaults.update(kwargs)
        return models.Field.formfield(self, **defaults)


# --- Markdown ------------------------------------------------------------------


class MarkdownField(models.TextField):
    """Text field edited with a small Markdown toolbar + preview in the admin."""

    def formfield(self, **kwargs):
        kwargs["widget"] = MarkdownWidget
        return super().formfield(**kwargs)


# --- Uploads -------------------------------------------------------------------


@deconstructible
class UploadTo:
    """Random file names so uploads never collide or leak original names."""

    def __init__(self, folder: str):
        self.folder = folder

    def __call__(self, instance, filename):
        ext = Path(filename).suffix.lower()[:10]
        return f"{self.folder}/{uuid.uuid4().hex}{ext}"

    def __eq__(self, other):
        return isinstance(other, UploadTo) and other.folder == self.folder


# --- Bilingual helpers (return a (nepali, english) pair of model fields) -----------

BI_SUFFIX_NE = " (नेपाली)"
BI_SUFFIX_EN = " (English)"


def bi_char(label, max_length=200, *, required=True, help_text=""):
    ne = models.CharField(label + BI_SUFFIX_NE, max_length=max_length, blank=not required, help_text=help_text)
    en = models.CharField(
        label + BI_SUFFIX_EN, max_length=max_length, blank=True,
        help_text=(help_text + " " if help_text else "") + "Optional. If empty, the Nepali text is shown.",
    )
    return ne, en


def bi_text(label, *, required=False, help_text=""):
    ne = models.TextField(label + BI_SUFFIX_NE, blank=not required, help_text=help_text)
    en = models.TextField(
        label + BI_SUFFIX_EN, blank=True,
        help_text=(help_text + " " if help_text else "") + "Optional. If empty, the Nepali text is shown.",
    )
    return ne, en


def bi_md(label, *, required=False, help_text=""):
    ne = MarkdownField(label + BI_SUFFIX_NE, blank=not required, help_text=help_text)
    en = MarkdownField(
        label + BI_SUFFIX_EN, blank=True,
        help_text=(help_text + " " if help_text else "") + "Optional. If empty, the Nepali text is shown.",
    )
    return ne, en
