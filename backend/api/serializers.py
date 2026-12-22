from rest_framework import serializers

from content.models import Activity, Album, Event, Notice, NoticeAttachment, Photo
from core.dates import bs_iso
from core.fields import BSDateField
from core.markdown_utils import render_markdown
from core.models import ContactMessage, SiteSettings, phone_validator
from core.sample import has_sample_content
from organisation.models import AboutPage, CommitteeMember, HistoryMilestone, Objective
from temple.models import Deity, Temple
from transparency.models import DonationSummary, TransparencyDocument

COMMON_HIDDEN = ("is_published", "is_sample", "created_at", "updated_at")


def hidden(model, *extra):
    names = {f.name for f in model._meta.fields}
    return tuple(n for n in (*COMMON_HIDDEN, *extra) if n in names)


class PublicSerializer(serializers.ModelSerializer):
    """Adds <date>_bs for BS-entered dates and converts Markdown fields to safe HTML."""

    markdown_fields: tuple[str, ...] = ()

    def to_representation(self, instance):
        data = super().to_representation(instance)
        for base in self.markdown_fields:
            for lang in ("ne", "en"):
                key = f"{base}_{lang}"
                if key in data:
                    data[key] = render_markdown(data[key])
        for field in instance._meta.fields:
            if isinstance(field, BSDateField) and field.name in data:
                data[f"{field.name}_bs"] = bs_iso(getattr(instance, field.name))
        return data


def lite(cls, *drop, remove=()):
    """List version of a serializer without the heavy text fields."""

    class Meta(cls.Meta):
        exclude = (*cls.Meta.exclude, *drop)

    attrs = {"Meta": Meta, "markdown_fields": (), **{name: None for name in remove}}
    return type(f"{cls.__name__}Lite", (cls,), attrs)


class SiteSettingsSerializer(PublicSerializer):
    markdown_fields = ("intro",)
    has_sample_content = serializers.SerializerMethodField()

    class Meta:
        model = SiteSettings
        exclude = hidden(SiteSettings, "id")

    def get_has_sample_content(self, obj) -> bool:
        return has_sample_content()


class AboutPageSerializer(PublicSerializer):
    markdown_fields = ("history",)

    class Meta:
        model = AboutPage
        exclude = hidden(AboutPage, "id")


class ObjectiveSerializer(PublicSerializer):
    class Meta:
        model = Objective
        exclude = hidden(Objective, "id")


class MilestoneSerializer(PublicSerializer):
    markdown_fields = ("description",)

    class Meta:
        model = HistoryMilestone
        exclude = hidden(HistoryMilestone, "id")


class CommitteeMemberSerializer(PublicSerializer):
    markdown_fields = ("bio",)

    class Meta:
        model = CommitteeMember
        exclude = hidden(CommitteeMember)


class ActivitySerializer(PublicSerializer):
    markdown_fields = ("body",)

    class Meta:
        model = Activity
        exclude = hidden(Activity)


class EventSerializer(PublicSerializer):
    markdown_fields = ("description",)
    is_upcoming = serializers.BooleanField(read_only=True)

    class Meta:
        model = Event
        exclude = hidden(Event)


class AttachmentSerializer(PublicSerializer):
    size_bytes = serializers.SerializerMethodField()

    class Meta:
        model = NoticeAttachment
        exclude = hidden(NoticeAttachment, "notice")

    def get_size_bytes(self, obj) -> int | None:
        try:
            return obj.file.size
        except (OSError, ValueError):
            return None


class NoticeSerializer(PublicSerializer):
    markdown_fields = ("body",)
    attachments = AttachmentSerializer(many=True, read_only=True)

    class Meta:
        model = Notice
        exclude = hidden(Notice)


class PhotoSerializer(PublicSerializer):
    class Meta:
        model = Photo
        exclude = hidden(Photo, "album")


class AlbumSerializer(PublicSerializer):
    markdown_fields = ("description",)
    photos = PhotoSerializer(many=True, read_only=True)
    photo_count = serializers.SerializerMethodField()
    cover_image = serializers.SerializerMethodField()

    class Meta:
        model = Album
        exclude = hidden(Album)

    def get_photo_count(self, obj) -> int:
        return len(obj.photos.all())

    def get_cover_image(self, obj) -> str | None:
        image = obj.cover or next(iter(p.image for p in obj.photos.all()), None)
        if not image:
            return None
        request = self.context.get("request")
        return request.build_absolute_uri(image.url) if request else image.url


class TransparencyDocumentSerializer(PublicSerializer):
    markdown_fields = ("description",)
    size_bytes = serializers.SerializerMethodField()

    class Meta:
        model = TransparencyDocument
        exclude = hidden(TransparencyDocument)

    def get_size_bytes(self, obj) -> int | None:
        try:
            return obj.file.size
        except (OSError, ValueError):
            return None


class DonationSummarySerializer(PublicSerializer):
    markdown_fields = ("description",)

    class Meta:
        model = DonationSummary
        exclude = hidden(DonationSummary)


class DeitySerializer(PublicSerializer):
    markdown_fields = ("description",)

    class Meta:
        model = Deity
        exclude = hidden(Deity)


class TempleSerializer(PublicSerializer):
    markdown_fields = ("history", "visiting_info", "etiquette")

    class Meta:
        model = Temple
        exclude = hidden(Temple, "id")


ActivityListSerializer = lite(ActivitySerializer, "body_ne", "body_en")
EventListSerializer = lite(EventSerializer, "description_ne", "description_en")
NoticeListSerializer = lite(NoticeSerializer, "body_ne", "body_en")
AlbumListSerializer = lite(AlbumSerializer, "description_ne", "description_en", remove=("photos",))


class ContactSerializer(serializers.ModelSerializer):
    # Honeypot: real visitors never see or fill this.
    website = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=200)
    name = serializers.CharField(min_length=2, max_length=100)
    message = serializers.CharField(min_length=10, max_length=3000)
    phone = serializers.CharField(required=False, allow_blank=True, max_length=20, validators=[phone_validator])
    subject = serializers.CharField(required=False, allow_blank=True, max_length=150)
    email = serializers.EmailField(required=False, allow_blank=True)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "phone", "subject", "message", "website"]

    def validate(self, attrs):
        if not attrs.get("email") and not attrs.get("phone"):
            raise serializers.ValidationError(
                {"email": "Please give an email address or a phone number so we can reply."}
            )
        return attrs
