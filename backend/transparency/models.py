from django.core.validators import RegexValidator
from django.db import models
from django.utils import timezone

from core.fields import BSDateField, UploadTo, bi_char, bi_md
from core.models import PublishableModel
from core.validators import validate_pdf

fiscal_year_validator = RegexValidator(r"^\d{4}/\d{2}$", "Use the format 2081/82.")


class TransparencyDocument(PublishableModel):
    api_tag = "transparency"

    class DocType(models.TextChoices):
        ANNUAL = "annual", "Annual report"
        FINANCIAL = "financial", "Financial report"

    doc_type = models.CharField("Type", max_length=12, choices=DocType.choices)
    fiscal_year = models.CharField(
        "Fiscal year (BS)", max_length=7, validators=[fiscal_year_validator], help_text="Format 2081/82."
    )
    title_ne, title_en = bi_char("Title", 250)
    description_ne, description_en = bi_md("Description")
    file = models.FileField("PDF file", upload_to=UploadTo("transparency"), validators=[validate_pdf])
    published_date = BSDateField("Date published", default=timezone.localdate)

    class Meta:
        ordering = ["-fiscal_year", "-published_date", "-id"]
        verbose_name = "Annual / financial report"
        verbose_name_plural = "Annual & financial reports"

    def __str__(self):
        return f"{self.fiscal_year} – {self.title_ne}"


class DonationSummary(PublishableModel):
    api_tag = "donations"

    fiscal_year = models.CharField(
        "Fiscal year (BS)", max_length=7, validators=[fiscal_year_validator], help_text="Format 2081/82."
    )
    title_ne, title_en = bi_char("Title", 250)
    description_ne, description_en = bi_md("Summary")
    total_amount = models.DecimalField(
        "Total donations (NPR)", max_digits=14, decimal_places=2, null=True, blank=True,
        help_text="Leave blank if the figure is not to be shown.",
    )
    file = models.FileField(
        "PDF file", upload_to=UploadTo("transparency"), blank=True, validators=[validate_pdf]
    )

    class Meta:
        ordering = ["-fiscal_year", "-id"]
        verbose_name = "Donation summary"
        verbose_name_plural = "Donation summaries"

    def __str__(self):
        return f"{self.fiscal_year} – {self.title_ne}"
