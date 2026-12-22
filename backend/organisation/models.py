from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

from core.fields import BSDateField, UploadTo, bi_char, bi_md, bi_text
from core.models import ContentModel, PublishableModel, SingletonModel
from core.validators import validate_image


class AboutPage(SingletonModel):
    api_tag = "about"

    history_ne, history_en = bi_md("History of the samiti")
    image = models.ImageField(
        upload_to=UploadTo("about"), blank=True, validators=[validate_image],
        help_text="Optional photo shown on the About page.",
    )
    formed_year_bs = models.PositiveSmallIntegerField(
        "Year formed (BS)", default=2043, validators=[MinValueValidator(1990), MaxValueValidator(2100)]
    )

    class Meta:
        verbose_name = "About page"
        verbose_name_plural = "About page"


class Objective(ContentModel):
    api_tag = "about"

    text_ne, text_en = bi_text("Objective", required=False)
    order = models.PositiveIntegerField(default=0, help_text="Smaller numbers appear first.")

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return (self.text_ne or self.text_en)[:60]


class HistoryMilestone(ContentModel):
    api_tag = "about"

    year_bs = models.PositiveSmallIntegerField(
        "Year (BS)", validators=[MinValueValidator(1990), MaxValueValidator(2100)], help_text="e.g. 2043"
    )
    title_ne, title_en = bi_char("Title", 200)
    description_ne, description_en = bi_md("Description")

    class Meta:
        ordering = ["year_bs", "id"]
        verbose_name = "History milestone"

    def __str__(self):
        return f"{self.year_bs} – {self.title_ne}"


class CommitteeMember(PublishableModel):
    api_tag = "committee"

    name_ne, name_en = bi_char("Name", 150)
    position_ne, position_en = bi_char("Position", 150)
    photo = models.ImageField(upload_to=UploadTo("committee"), blank=True, validators=[validate_image])
    tenure_start = BSDateField("Tenure start", null=True, blank=True)
    tenure_end = BSDateField("Tenure end", null=True, blank=True, help_text="Leave blank if the tenure is ongoing.")
    bio_ne, bio_en = bi_md("Short biography")
    display_order = models.PositiveIntegerField(default=0, help_text="Smaller numbers appear first.")
    is_current = models.BooleanField("Current member", default=True)

    class Meta:
        ordering = ["display_order", "id"]
        verbose_name = "Committee member"

    def __str__(self):
        return f"{self.name_ne} – {self.position_ne}"
