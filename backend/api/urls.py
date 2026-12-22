from django.urls import include, path
from rest_framework.routers import SimpleRouter

from . import views

router = SimpleRouter()
router.register("committee-members", views.CommitteeMemberViewSet, basename="committee-member")
router.register("activities", views.ActivityViewSet, basename="activity")
router.register("events", views.EventViewSet, basename="event")
router.register("notices", views.NoticeViewSet, basename="notice")
router.register("albums", views.AlbumViewSet, basename="album")
router.register("transparency", views.TransparencyViewSet, basename="transparency")
router.register("donation-summaries", views.DonationSummaryViewSet, basename="donation-summary")

urlpatterns = [
    path("home/", views.HomeView.as_view(), name="home"),
    path("site-settings/", views.SiteSettingsView.as_view(), name="site-settings"),
    path("about/", views.AboutView.as_view(), name="about"),
    path("temple/", views.TempleView.as_view(), name="temple"),
    path("sitemap/", views.SitemapView.as_view(), name="sitemap"),
    path("contact/", views.ContactView.as_view(), name="contact"),
    path("", include(router.urls)),
]
