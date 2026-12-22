# विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति
**Bindhyabasini Religious Area Development Committee — Miruwa, Pokhara-2, Nepal**

Official organisation website built as a monorepo with a Django REST API (`backend/`) and a bilingual Nepali/English Next.js frontend (`frontend/`).

## Stack
- **Backend (`backend/`)**: Django 6.1, Django REST Framework, `drf-spectacular`, `nepali-datetime`, `markdown` + `nh3`, Pillow, WhiteNoise — managed with **uv** (`pyproject.toml`, `uv.lock`).
- **Frontend (`frontend/`)**: Next.js 16 (App Router, TypeScript), Tailwind CSS 4 — managed with **Bun** (`package.json`, `bun.lock`).
- **Database**: SQLite for local development; PostgreSQL-ready via `DATABASE_URL` (`psycopg[binary]` included).

## Project layout
```text
.
├─ backend/          # Django admin, models, public read-only API + contact endpoint
│  ├─ config/        # Settings, URLs, WSGI/ASGI
│  ├─ core/          # SiteSettings, ContactMessage, BS dates, Markdown widget, sample commands
│  ├─ organisation/  # AboutPage, Objective, HistoryMilestone, CommitteeMember
│  ├─ content/       # Activity, Event, Notice, NoticeAttachment, Album, Photo
│  ├─ transparency/  # TransparencyDocument, DonationSummary
│  ├─ temple/        # Temple, Deity
│  ├─ api/           # Serializers, ViewSets, throttles, URLs
│  └─ tests/         # pytest-django test suite
├─ frontend/         # Next.js App Router (Nepali default /ne, English /en)
│  ├─ app/           # [locale] pages, /api/revalidate, sitemap.ts, robots.ts
│  ├─ components/    # Header, Footer, SampleBanner, LightboxGallery, ContactForm
│  └─ lib/           # API client, i18n/BS date formatters, dictionaries, metadata
└─ README.md
```

---

## Local development

### Prerequisites
- [uv](https://docs.astral.sh/uv/) (Python 3.12+)
- [Bun](https://bun.sh/)

### 1. Backend
```bash
cd backend
cp .env.example .env
uv sync
uv run python manage.py migrate
uv run python manage.py seed_sample_data   # optional preview data (clearly marked SAMPLE)
uv run python manage.py createsuperuser    # create an admin login
uv run python manage.py runserver 8000
```
- Admin panel: `http://127.0.0.1:8000/admin/`
- API root: `http://127.0.0.1:8000/api/v1/`
- Interactive API docs: `http://127.0.0.1:8000/api/docs/`

### 2. Frontend
```bash
cd frontend
cp .env.example .env.local
bun install
bun run dev
```
- Website (Nepali default): `http://localhost:3000/` (redirects to `/ne`)
- English: `http://localhost:3000/en`

---

## Sample data
- Load sample content: `cd backend && uv run python manage.py seed_sample_data`
- Remove all sample content and uploaded sample files (keeping any real content untouched):
  ```bash
  cd backend
  uv run python manage.py delete_sample_data
  ```
- While any published sample record exists, the website automatically displays a "SAMPLE content" banner. It disappears automatically once sample data is deleted or replaced.

---

## Verification commands
- **Backend tests**: `cd backend && uv run pytest`
- **Frontend lint**: `cd frontend && bun run lint`
- **Frontend typecheck**: `cd frontend && bunx tsc --noEmit`
- **Frontend production build** (works even when the backend API is offline): `cd frontend && bun run build`

---

## Production & PostgreSQL notes
1. **Database**: set `DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/DBNAME` in `backend/.env` and run `uv run python manage.py migrate`.
2. **Security**: set `DEBUG=False`, a 50+ character random `SECRET_KEY`, exact `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, and HTTPS flags (`USE_X_FORWARDED_PROTO=True`, `SECURE_SSL_REDIRECT=True`, `SECURE_HSTS_SECONDS=31536000`).
3. **Reverse proxy & contact throttling**: set `NUM_PROXIES` in `backend/.env` to the exact number of reverse proxies (e.g. `1` behind nginx/Caddy) so contact rate limiting uses the real visitor IP without trusting spoofed `X-Forwarded-For` headers. Use a shared `CACHE_URL` (e.g. Redis) if running multiple backend workers.
4. **Static & media files**: run `uv run python manage.py collectstatic` (WhiteNoise serves admin static files). Serve `backend/media/` via nginx/Caddy or object storage in production.
5. **Instant cache refresh**: set the same `REVALIDATE_SECRET` in both `backend/.env` and `frontend/.env.local`, and point `REVALIDATE_URL` to `https://your-site/api/revalidate`. Saving or deleting content in the Django admin immediately refreshes the affected frontend pages (with 5-minute ISR as backup).

---

## Guide for committee staff (Django Admin)
1. **Sign in** at `/admin/`. Staff accounts added to the **Content Editors** group can manage all website pages and read contact messages without access to user/permission settings.
2. **Nepali & English fields**: enter Nepali text first. English is optional — if left blank, the Nepali text is shown on both versions.
3. **Dates**: enter dates in **Bikram Sambat (BS)** as `YYYY-MM-DD` (for example `2083-09-06`; Devanagari digits like `२०८३-०९-०६` also work). The website automatically displays BS on the Nepali site and AD on the English site.
4. **Formatting text**: use the toolbar above long text boxes (Bold, Italic, Heading, Lists, Quote, Link) and click **Preview** to see how it will look. Press Enter once for a new line.
5. **PDFs & photos**: images accept JPEG, PNG, or WebP (up to 5 MB). Attachments and transparency reports accept `.pdf` files (up to 10 MB).
6. **Publishing**: untick **Published** to hide an item without deleting it. Tick **Pin to top** on urgent notices so they appear first.
7. **Replacing sample data**: either edit each item and use the "Mark selected as real content" admin action, or run `delete_sample_data` before entering real records.
