from django.db import models

from core.fields import UploadTo, bi_char, bi_md
from core.models import ContentModel, PublishableModel, SingletonModel
from core.validators import validate_image


class Temple(SingletonModel):
    api_tag = "temple"

    history_ne, history_en = bi_md("Brief history")
    image = models.ImageField(upload_to=UploadTo("temple"), blank=True, validators=[validate_image])
    visiting_info_ne, visiting_info_en = bi_md("Visiting information")
    darshan_hours_ne, darshan_hours_en = bi_char("Opening / darshan hours", 250, required=False)
    etiquette_ne, etiquette_en = bi_md("Etiquette and guidance for visitors")

    class Meta:
        verbose_name = "Temple page"
        verbose_name_plural = "Temple page"


class Deity(PublishableModel):
    api_tag = "temple"

    name_ne, name_en = bi_char("Name", 150)
    description_ne, description_en = bi_md("Description")
    image = models.ImageField(upload_to=UploadTo("deities"), blank=True, validators=[validate_image])
    order = models.PositiveIntegerField(default=0, help_text="Smaller numbers appear first.")

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Deity"
        verbose_name_plural = "Deities"

    def __str__(self):
        return self.name_ne
