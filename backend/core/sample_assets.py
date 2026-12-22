"""Generated placeholder images and PDFs for sample data. Everything is clearly labelled SAMPLE."""

import io

from django.core.files.base import ContentFile
from PIL import Image, ImageDraw, ImageFont


def placeholder_image(label: str, size=(1200, 800), colour=(139, 26, 26)) -> ContentFile:
    img = Image.new("RGB", size, colour)
    draw = ImageDraw.Draw(img)
    w, h = size
    for i in range(0, w + h, 80):  # subtle diagonal stripes
        draw.line([(i, 0), (0, i)], fill=tuple(min(255, c + 18) for c in colour), width=6)
    try:
        big = ImageFont.load_default(size=max(24, w // 12))
        small = ImageFont.load_default(size=max(14, w // 30))
    except TypeError:  # very old Pillow
        big = small = ImageFont.load_default()
    draw.text((w / 2, h / 2 - h * 0.05), "SAMPLE", fill=(255, 244, 224), font=big, anchor="mm")
    draw.text((w / 2, h / 2 + h * 0.12), label, fill=(255, 244, 224), font=small, anchor="mm")
    buf = io.BytesIO()
    img.save(buf, "JPEG", quality=70, optimize=True)
    return ContentFile(buf.getvalue())


def placeholder_pdf(title: str) -> ContentFile:
    """A tiny valid one-page PDF reading 'SAMPLE DOCUMENT'."""
    safe = title.encode("ascii", "ignore").decode().replace("(", "").replace(")", "") or "Document"
    stream = f"BT /F1 28 Tf 72 720 Td (SAMPLE DOCUMENT) Tj 0 -40 Td /F1 14 Tf ({safe}) Tj ET".encode()
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R "
        b"/Resources << /Font << /F1 5 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ]
    out = bytearray(b"%PDF-1.4\n")
    offsets = []
    for i, body in enumerate(objects, start=1):
        offsets.append(len(out))
        out += b"%d 0 obj\n" % i + body + b"\nendobj\n"
    xref = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1)
    for off in offsets:
        out += b"%010d 00000 n \n" % off
    out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objects) + 1, xref)
    return ContentFile(bytes(out))
