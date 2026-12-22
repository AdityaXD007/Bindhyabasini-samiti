"""Bikram Sambat (BS) <-> Gregorian (AD) helpers. AD is what the database stores."""

import datetime

import nepali_datetime

_DEVANAGARI_DIGITS = str.maketrans("०१२३४५६७८९", "0123456789")


def ad_to_bs(value: datetime.date | None):
    """Return a nepali_datetime.date, or None if empty / outside the supported range."""
    if not value:
        return None
    if isinstance(value, datetime.datetime):
        value = value.date()
    try:
        return nepali_datetime.date.from_datetime_date(value)
    except (ValueError, OverflowError):
        return None


def bs_iso(value: datetime.date | None) -> str | None:
    """AD date -> BS date as ASCII 'YYYY-MM-DD' (e.g. 2083-09-06)."""
    bs = ad_to_bs(value)
    return f"{bs.year:04d}-{bs.month:02d}-{bs.day:02d}" if bs else None


def parse_bs(text: str) -> datetime.date:
    """Parse BS text (ASCII or Devanagari digits; '-', '/' or '.' separators) to an AD date.

    Raises ValueError for anything that is not a real BS calendar date.
    """
    cleaned = str(text).strip().translate(_DEVANAGARI_DIGITS)
    for sep in ("/", "."):
        cleaned = cleaned.replace(sep, "-")
    parts = cleaned.split("-")
    if len(parts) != 3 or not all(p.isdigit() for p in parts):
        raise ValueError("format")
    year, month, day = (int(p) for p in parts)
    return nepali_datetime.date(year, month, day).to_datetime_date()
