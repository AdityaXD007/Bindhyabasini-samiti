"""Upload validators: images (JPEG/PNG/WebP) and PDFs, with size limits."""

import os

from django.conf import settings
from django.core.exceptions import ValidationError
from PIL import Image

ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}
MAX_IMAGE_PIXELS = 50_000_000


def _already_stored(file) -> bool:
    # Existing files re-validated on every admin save are skipped.
    return bool(getattr(file, "_committed", False))


def validate_image(file):
    if _already_stored(file):
        return
    limit = settings.MAX_IMAGE_UPLOAD_MB * 1024 * 1024
    if file.size > limit:
        raise ValidationError(f"Image is too large. Maximum size is {settings.MAX_IMAGE_UPLOAD_MB} MB.")
    try:
        file.seek(0)
        with Image.open(file) as img:
            fmt = img.format
            width, height = img.size
            img.verify()
    except Exception as exc:  # Pillow raises many different errors for bad files
        raise ValidationError("This file is not a valid image.") from exc
    finally:
        file.seek(0)
    if fmt not in ALLOWED_IMAGE_FORMATS:
        raise ValidationError("Only JPEG, PNG or WebP images are allowed.")
    if width * height > MAX_IMAGE_PIXELS:
        raise ValidationError("Image dimensions are too large.")


def validate_pdf(file):
    if _already_stored(file):
        return
    limit = settings.MAX_PDF_UPLOAD_MB * 1024 * 1024
    if file.size > limit:
        raise ValidationError(f"PDF is too large. Maximum size is {settings.MAX_PDF_UPLOAD_MB} MB.")
    if os.path.splitext(file.name)[1].lower() != ".pdf":
        raise ValidationError("Only .pdf files are allowed.")
    file.seek(0)
    header = file.read(5)
    file.seek(0)
    if header != b"%PDF-":
        raise ValidationError("This file is not a valid PDF.")
