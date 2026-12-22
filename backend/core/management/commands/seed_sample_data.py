"""Create clearly-marked SAMPLE content so the site can be previewed.

Only facts from the project brief are used (organisation name, Miruwa Pokhara-2,
formed 2043 BS, Navadurga Mahotsav during Dashain). Names, dates, figures and
committee member photos are placeholders. Remove everything with:
    manage.py delete_sample_data
"""

import datetime
from pathlib import Path

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from content.models import Activity, Album, Event, Notice, NoticeAttachment, Photo
from core import sample_assets as assets
from core.models import SiteSettings
from core.sample import delete_sample_data
from organisation.models import AboutPage, CommitteeMember, HistoryMilestone, Objective
from temple.models import Deity, Temple
from transparency.models import DonationSummary, TransparencyDocument

TAG_NE = "[नमूना] "
TAG_EN = "[SAMPLE] "

LOCAL_IMAGES_DIR = Path(settings.BASE_DIR).parent / "frontend" / "public" / "images"


def s(model, **kw):
    return model.objects.create(is_sample=True, **kw)


def temple_photo_or_placeholder(filename: str, fallback_label: str) -> ContentFile:
    """Use a bundled Wikimedia Commons Bindhyabasini photo if present, else a SAMPLE placeholder."""
    path = LOCAL_IMAGES_DIR / filename
    if path.is_file():
        return ContentFile(path.read_bytes())
    return assets.placeholder_image(fallback_label)


class Command(BaseCommand):
    help = "Create sample content (marked SAMPLE). Re-running replaces earlier sample data."

    @transaction.atomic
    def handle(self, *args, **options):
        delete_sample_data()
        today = timezone.localdate()
        day = datetime.timedelta

        # Singletons: only filled if still empty, so real edits are never overwritten.
        # Logo/hero/intro/about/temple images are left empty so the frontend uses
        # frontend/public/images/ defaults until staff upload their own in Django Admin.
        ss = SiteSettings.get_solo()
        if not ss.intro_ne:
            ss.intro_ne = (
                TAG_NE + "यो नमूना परिचय हो। समितिको वास्तविक परिचय व्यवस्थापन पृष्ठबाट थप्नुहोस्।"
            )
            ss.intro_en = TAG_EN + "This is a sample introduction. Replace it from the admin."
            ss.tagline_ne = TAG_NE + "नमूना ट्यागलाइन"
            ss.tagline_en = TAG_EN + "sample tagline"
            ss.is_sample = True
            ss.save()

        about = AboutPage.get_solo()
        if not about.history_ne:
            about.history_ne = (
                "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति वि.सं. २०४३ मा गठन भएको हो।\n"
                + TAG_NE + "थप इतिहास यहाँ लेखिनेछ।"
            )
            about.history_en = (
                "The Bindhyabasini Religious Area Development Committee was formed in 2043 BS.\n"
                + TAG_EN + "More history will be written here."
            )
            about.is_sample = True
            about.save()
        s(HistoryMilestone, year_bs=2043, title_ne="समितिको गठन", title_en="Formation of the samiti",
          description_ne=TAG_NE + "नमूना विवरण।", description_en=TAG_EN + "Sample description.")
        for i in range(1, 4):
            s(Objective, order=i, text_ne=f"{TAG_NE}उद्देश्य {i}", text_en=f"{TAG_EN}Objective {i}")

        # Committee members always use clearly labelled SAMPLE placeholders (never invent real people's photos).
        positions = [("अध्यक्ष", "President"), ("उपाध्यक्ष", "Vice-President"), ("सचिव", "Secretary"),
                     ("कोषाध्यक्ष", "Treasurer"), ("सदस्य", "Member")]
        for i, (pne, pen) in enumerate(positions, start=1):
            m = CommitteeMember(
                name_ne=f"{TAG_NE}सदस्य {i}", name_en=f"Sample Member {i}", position_ne=pne, position_en=pen,
                display_order=i, is_sample=True,
            )
            m.photo.save(f"member{i}.jpg", assets.placeholder_image(f"Member {i}", (600, 600)), save=False)
            m.save()

        activity_defs = [
            ("social", "सामाजिक सेवा", "Social service", "courtyard.jpg"),
            ("religious", "धार्मिक तथा सांस्कृतिक कार्यक्रम", "Religious and cultural programme", "golden-pillars.jpg"),
            ("development", "क्षेत्र विकास", "Area development", "complex-shrine.jpg"),
        ]
        for i, (cat, tne, ten, img_name) in enumerate(activity_defs, start=1):
            a = Activity(
                title_ne=f"{TAG_NE}{tne}", title_en=f"{TAG_EN}{ten}", category=cat, is_featured=True,
                display_order=i, summary_ne=TAG_NE + "नमूना सारांश।", summary_en=TAG_EN + "Sample summary.",
                body_ne=TAG_NE + "नमूना विवरण।\nयो पङ्क्ति नयाँ लाइनमा देखिन्छ।",
                body_en=TAG_EN + "Sample details.\nThis line appears on a new line.", is_sample=True,
            )
            a.image.save(f"activity{i}.jpg", temple_photo_or_placeholder(img_name, ten), save=False)
            a.save()

        # Dates below are placeholders relative to today, not real schedules.
        nav = Event(
            title_ne="नवदुर्गा महोत्सव", title_en="Navadurga Mahotsav", is_navadurga=True, is_featured=True,
            start_date=today + day(days=30), end_date=today + day(days=39),
            venue_ne="मिरुवा, पोखरा-२", venue_en="Miruwa, Pokhara-2",
            description_ne=TAG_NE + "दशैँको समयमा हुने नवदुर्गा महोत्सवको नमूना विवरण। मिति नमूना मात्र हो।",
            description_en=TAG_EN + "Sample details of the Navadurga Mahotsav held during Dashain. Dates are placeholders.",
            is_sample=True,
        )
        nav.image.save("navadurga.jpg", temple_photo_or_placeholder("festival-devotees.jpg", "Navadurga Mahotsav"), save=False)
        nav.save()

        up = Event(
            title_ne=f"{TAG_NE}आगामी कार्यक्रम", title_en=f"{TAG_EN}Upcoming programme",
            start_date=today + day(days=12), venue_ne="मिरुवा, पोखरा-२", venue_en="Miruwa, Pokhara-2",
            description_ne=TAG_NE + "नमूना विवरण।", description_en=TAG_EN + "Sample details.", is_sample=True,
        )
        up.image.save("event_upcoming.jpg", temple_photo_or_placeholder("courtyard.jpg", "Upcoming programme"), save=False)
        up.save()

        past = Event(
            title_ne=f"{TAG_NE}सम्पन्न कार्यक्रम", title_en=f"{TAG_EN}Past programme",
            start_date=today - day(days=60), is_featured=False,
            venue_ne="मिरुवा, पोखरा-२", venue_en="Miruwa, Pokhara-2",
            description_ne=TAG_NE + "नमूना विवरण।", description_en=TAG_EN + "Sample details.", is_sample=True,
        )
        past.image.save("event_past.jpg", temple_photo_or_placeholder("golden-pillars.jpg", "Past programme"), save=False)
        past.save()

        for i in range(1, 4):
            n = s(Notice, title_ne=f"{TAG_NE}सूचना {i}", title_en=f"{TAG_EN}Notice {i}",
                  category="news" if i == 3 else "notice", is_pinned=(i == 1),
                  published_date=today - day(days=i * 5),
                  body_ne=TAG_NE + "नमूना सूचना।\nदोस्रो लाइन।", body_en=TAG_EN + "Sample notice.\nSecond line.")
            if i < 3:
                att = NoticeAttachment(notice=n, label_ne="नमूना PDF", label_en="Sample PDF", is_sample=True)
                att.file.save(f"notice{i}.pdf", assets.placeholder_pdf(f"Notice {i}"), save=False)
                att.save()

        album_sets = [
            (
                "मन्दिर परिसर", "Temple Complex",
                ["hero.jpg", "intro.jpg", "temple.jpg", "courtyard.jpg"],
            ),
            (
                "उत्सव तथा दर्शन", "Festivals & Devotees",
                ["festival-devotees.jpg", "golden-pillars.jpg", "complex-shrine.jpg", "radha-krishna-shrine.jpg"],
            ),
        ]
        for i, (tne, ten, files) in enumerate(album_sets, start=1):
            album = s(Album, title_ne=f"{TAG_NE}{tne}", title_en=f"{TAG_EN}{ten}", date=today - day(days=40 * i),
                      event=past if i == 2 else None, description_ne=TAG_NE + "नमूना एल्बम।",
                      description_en=TAG_EN + "Sample album.")
            for p, img_name in enumerate(files, start=1):
                ph = Photo(album=album, order=p, caption_ne=f"नमूना फोटो {p}", caption_en=f"Sample photo {p}",
                           is_sample=True)
                ph.image.save(
                    f"a{i}p{p}.jpg",
                    temple_photo_or_placeholder(img_name, f"Album {i} photo {p}"),
                    save=False,
                )
                ph.save()

        for kind, fy, title_ne, title_en in [
            ("annual", "2081/82", "वार्षिक प्रतिवेदन", "Annual report"),
            ("financial", "2081/82", "आर्थिक प्रतिवेदन", "Financial report"),
        ]:
            d = TransparencyDocument(
                doc_type=kind, fiscal_year=fy, title_ne=f"{TAG_NE}{title_ne}", title_en=f"{TAG_EN}{title_en}",
                description_ne=TAG_NE + "नमूना कागजात। वास्तविक विवरण होइन।",
                description_en=TAG_EN + "Sample document. Not real figures.", is_sample=True,
            )
            d.file.save(f"{kind}.pdf", assets.placeholder_pdf(title_en), save=False)
            d.save()
        s(DonationSummary, fiscal_year="2081/82", title_ne=f"{TAG_NE}दान सारांश", title_en=f"{TAG_EN}Donation summary",
          description_ne=TAG_NE + "रकम देखाइएको छैन।", description_en=TAG_EN + "No amount shown.")

        temple = Temple.get_solo()
        if not temple.history_ne:
            temple.history_ne = TAG_NE + "मन्दिरको संक्षिप्त इतिहास यहाँ लेखिनेछ।"
            temple.history_en = TAG_EN + "A brief temple history will be written here."
            temple.visiting_info_ne = TAG_NE + "भ्रमण जानकारी यहाँ लेखिनेछ।"
            temple.visiting_info_en = TAG_EN + "Visiting information will be written here."
            temple.darshan_hours_ne = TAG_NE + "समय थपिनेछ"
            temple.darshan_hours_en = TAG_EN + "hours to be added"
            temple.is_sample = True
            temple.save()

        deity_imgs = ["radha-krishna-shrine.jpg", "complex-shrine.jpg"]
        for i, img_name in enumerate(deity_imgs, start=1):
            d = Deity(
                order=i, name_ne=f"{TAG_NE}देवता {i}", name_en=f"Sample Deity {i}",
                description_ne=TAG_NE + "नमूना विवरण।", description_en=TAG_EN + "Sample description.",
                is_sample=True,
            )
            d.image.save(f"deity{i}.jpg", temple_photo_or_placeholder(img_name, f"Deity {i}"), save=False)
            d.save()

        self.stdout.write(self.style.SUCCESS("Sample data created. Remove with: manage.py delete_sample_data"))
