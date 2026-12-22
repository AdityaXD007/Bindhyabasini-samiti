from django.db.models import Prefetch, Q
from django.utils import timezone
from drf_spectacular.utils import extend_schema
from rest_framework import filters, generics, status, viewsets
from rest_framework.response import Response
from rest_framework.views import APIView

from content.models import Activity, Album, Event, Notice, Photo
from core.models import SiteSettings
from organisation.models import AboutPage, CommitteeMember, HistoryMilestone, Objective
from temple.models import Deity, Temple
from transparency.models import DonationSummary, TransparencyDocument

from . import serializers as s
from .throttles import ContactThrottle, client_ip, ip_fingerprint


def truthy(value) -> bool:
    return str(value).lower() in {"1", "true", "yes"}


class PublicViewSet(viewsets.ReadOnlyModelViewSet):
    """Read-only, published items only, looked up by slug where the model has one."""

    list_serializer_class = None
    search_fields: list[str] = []
    filter_backends = [filters.SearchFilter]

    def get_serializer_class(self):
        if self.action == "list" and self.list_serializer_class:
            return self.list_serializer_class
        return self.serializer_class

    def get_queryset(self):
        return self.queryset.filter(is_published=True)


class SlugViewSet(PublicViewSet):
    lookup_field = "slug"
    lookup_value_regex = "[^/]+"


class CommitteeMemberViewSet(PublicViewSet):
    queryset = CommitteeMember.objects.all()
    serializer_class = s.CommitteeMemberSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        current = self.request.query_params.get("current")
        if current is not None:
            qs = qs.filter(is_current=truthy(current))
        return qs


class ActivityViewSet(SlugViewSet):
    queryset = Activity.objects.all()
    serializer_class = s.ActivitySerializer
    list_serializer_class = s.ActivityListSerializer
    search_fields = ["title_ne", "title_en", "summary_ne", "summary_en"]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category=category)
        if truthy(self.request.query_params.get("featured", "")):
            qs = qs.filter(is_featured=True)
        return qs


def upcoming_q():
    today = timezone.localdate()
    return Q(end_date__gte=today) | Q(end_date__isnull=True, start_date__gte=today)


class EventViewSet(SlugViewSet):
    queryset = Event.objects.all()
    serializer_class = s.EventSerializer
    list_serializer_class = s.EventListSerializer
    search_fields = ["title_ne", "title_en", "venue_ne", "venue_en"]

    def get_queryset(self):
        qs = super().get_queryset()
        params = self.request.query_params
        if truthy(params.get("upcoming", "")):
            qs = qs.filter(upcoming_q()).order_by("start_date", "id")
        elif truthy(params.get("past", "")):
            qs = qs.exclude(upcoming_q()).order_by("-start_date", "-id")
        if truthy(params.get("navadurga", "")):
            qs = qs.filter(is_navadurga=True)
        return qs


class NoticeViewSet(SlugViewSet):
    queryset = Notice.objects.prefetch_related("attachments")
    serializer_class = s.NoticeSerializer
    list_serializer_class = s.NoticeListSerializer
    search_fields = ["title_ne", "title_en", "body_ne", "body_en"]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category=category)
        return qs


class AlbumViewSet(SlugViewSet):
    queryset = Album.objects.prefetch_related("photos")
    serializer_class = s.AlbumSerializer
    list_serializer_class = s.AlbumListSerializer
    search_fields = ["title_ne", "title_en"]


class TransparencyViewSet(PublicViewSet):
    queryset = TransparencyDocument.objects.all()
    serializer_class = s.TransparencyDocumentSerializer
    search_fields = ["title_ne", "title_en"]

    def get_queryset(self):
        qs = super().get_queryset()
        params = self.request.query_params
        if params.get("type"):
            qs = qs.filter(doc_type=params["type"])
        if params.get("fiscal_year"):
            qs = qs.filter(fiscal_year=params["fiscal_year"])
        return qs


class DonationSummaryViewSet(PublicViewSet):
    queryset = DonationSummary.objects.all()
    serializer_class = s.DonationSummarySerializer

    def get_queryset(self):
        qs = super().get_queryset()
        if self.request.query_params.get("fiscal_year"):
            qs = qs.filter(fiscal_year=self.request.query_params["fiscal_year"])
        return qs


class SiteSettingsView(APIView):
    @extend_schema(responses=s.SiteSettingsSerializer)
    def get(self, request):
        return Response(s.SiteSettingsSerializer(SiteSettings.get_solo(), context={"request": request}).data)


class AboutView(APIView):
    @extend_schema(responses=s.AboutPageSerializer)
    def get(self, request):
        ctx = {"request": request}
        return Response({
            "page": s.AboutPageSerializer(AboutPage.get_solo(), context=ctx).data,
            "objectives": s.ObjectiveSerializer(Objective.objects.all(), many=True, context=ctx).data,
            "milestones": s.MilestoneSerializer(HistoryMilestone.objects.all(), many=True, context=ctx).data,
        })


class TempleView(APIView):
    @extend_schema(responses=s.TempleSerializer)
    def get(self, request):
        ctx = {"request": request}
        return Response({
            "temple": s.TempleSerializer(Temple.get_solo(), context=ctx).data,
            "deities": s.DeitySerializer(Deity.objects.filter(is_published=True), many=True, context=ctx).data,
        })


class HomeView(APIView):
    """Everything the home page needs in one request."""

    @extend_schema(responses=None)
    def get(self, request):
        ctx = {"request": request}
        notices = Notice.objects.filter(is_published=True).prefetch_related("attachments")[:5]
        events = Event.objects.filter(is_published=True, is_featured=True).filter(upcoming_q()).order_by(
            "start_date", "id"
        )[:4]
        activities = Activity.objects.filter(is_published=True, is_featured=True)[:6]
        albums = Album.objects.filter(is_published=True).prefetch_related("photos")[:4]
        navadurga = (
            Event.objects.filter(is_published=True, is_navadurga=True).filter(upcoming_q()).order_by("start_date").first()
            or Event.objects.filter(is_published=True, is_navadurga=True).order_by("-start_date").first()
        )
        return Response({
            "settings": s.SiteSettingsSerializer(SiteSettings.get_solo(), context=ctx).data,
            "latest_notices": s.NoticeListSerializer(notices, many=True, context=ctx).data,
            "upcoming_events": s.EventListSerializer(events, many=True, context=ctx).data,
            "featured_activities": s.ActivityListSerializer(activities, many=True, context=ctx).data,
            "recent_albums": s.AlbumListSerializer(albums, many=True, context=ctx).data,
            "navadurga_event": s.EventListSerializer(navadurga, context=ctx).data if navadurga else None,
        })


class SitemapView(APIView):
    """Slugs and last-modified times for the frontend sitemap."""

    @extend_schema(responses=None)
    def get(self, request):
        def rows(model):
            return [
                {"slug": slug, "updated_at": updated}
                for slug, updated in model.objects.filter(is_published=True).values_list("slug", "updated_at")[:5000]
            ]

        return Response({
            "activities": rows(Activity), "events": rows(Event), "notices": rows(Notice), "albums": rows(Album),
        })


class ContactView(generics.CreateAPIView):
    """The only public write endpoint."""

    serializer_class = s.ContactSerializer
    throttle_classes = [ContactThrottle]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = dict(serializer.validated_data)
        if data.pop("website", ""):
            # Bot filled the hidden field: pretend success, store nothing.
            return Response({"detail": "ok"}, status=status.HTTP_201_CREATED)
        serializer.Meta.model.objects.create(ip_hash=ip_fingerprint(client_ip(request)), **data)
        return Response({"detail": "ok"}, status=status.HTTP_201_CREATED)
