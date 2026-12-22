"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { RefreshIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, ToggleSwitch } from "@/components/admin/AdminUI";

export default function AdminSettingsPage() {
  const { t, notify } = useAdmin();
  const [settings, setSettings] = useState({
    name_ne: "विन्ध्यवासिनी धार्मिक क्षेत्र विकास समिति",
    name_en: "Bindhyabasini Religious Area Development Committee",
    tagline_ne: "ऐतिहासिक सम्पदा संरक्षण र सामाजिक सेवामा समर्पित",
    tagline_en: "Dedicated to Sacred Heritage Conservation & Community Service",
    address_ne: "मिरुवा, पोखरा-२, कास्की, नेपाल",
    address_en: "Miruwa, Pokhara-2, Kaski, Nepal",
    phone: "+977-61-521000",
    email: "info@bindhyabasini.org.np",
    office_hours_ne: "आइतबार–शुक्रबार, बिहान १०:०० – बेलुका ५:००",
    office_hours_en: "Sunday–Friday, 10:00 AM – 5:00 PM",
    facebook_url: "https://facebook.com/bindhyabasinisamiti",
    youtube_url: "https://youtube.com/@bindhyabasinisamiti",
    map_latitude: "28.237988",
    map_longitude: "83.984012",
    has_sample_content: false,
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Site Settings", "साइट सेटिङ्स")}
        subtitle={t(
          "Configure organisation identity, contact details, map coordinates, and public site cache.",
          "संस्थाको परिचय, सम्पर्क विवरण, नक्सा र सार्वजनिक वेबसाइट सेटिङ्स मिलाउनुहोस्।",
        )}
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => notify(t("On-demand ISR revalidation triggered for /ne and /en.", "वेबसाइट क्यास रिफ्रेस गरियो।"), "info")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-muted"
            >
              <RefreshIcon className="h-4 w-4 text-crimson" />
              <span>{t("Revalidate Cache", "क्यास रिफ्रेस")}</span>
            </button>
            <button
              type="button"
              onClick={() => notify(t("Site settings saved.", "साइट सेटिङ्स सुरक्षित गरियो।"))}
              className="rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
            >
              {t("Save Settings", "सेटिङ्स सुरक्षित")}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Identity */}
        <AdminCard className="p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink border-b border-border pb-2.5">
            {t("Organisation Identity", "संस्थाको परिचय")}
          </h2>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Organisation Name (Nepali)
            </label>
            <input
              type="text"
              value={settings.name_ne}
              onChange={(e) => setSettings((s) => ({ ...s, name_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Organisation Name (English)
            </label>
            <input
              type="text"
              value={settings.name_en}
              onChange={(e) => setSettings((s) => ({ ...s, name_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Tagline (Nepali)
            </label>
            <input
              type="text"
              value={settings.tagline_ne}
              onChange={(e) => setSettings((s) => ({ ...s, tagline_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Tagline (English)
            </label>
            <input
              type="text"
              value={settings.tagline_en}
              onChange={(e) => setSettings((s) => ({ ...s, tagline_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
        </AdminCard>

        {/* Contact & Office Hours */}
        <AdminCard className="p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink border-b border-border pb-2.5">
            {t("Contact & Office Hours", "सम्पर्क र कार्यालय समय")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">Phone</label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings((s) => ({ ...s, phone: e.target.value }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">Email</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings((s) => ({ ...s, email: e.target.value }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Address (Nepali)
            </label>
            <input
              type="text"
              value={settings.address_ne}
              onChange={(e) => setSettings((s) => ({ ...s, address_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">
              Office Hours (English)
            </label>
            <input
              type="text"
              value={settings.office_hours_en}
              onChange={(e) => setSettings((s) => ({ ...s, office_hours_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
        </AdminCard>

        {/* Location & Social */}
        <AdminCard className="p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink border-b border-border pb-2.5">
            {t("Location & Social Channels", "नक्सा र सामाजिक सञ्जाल")}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">Latitude</label>
              <input
                type="text"
                value={settings.map_latitude}
                onChange={(e) => setSettings((s) => ({ ...s, map_latitude: e.target.value }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">Longitude</label>
              <input
                type="text"
                value={settings.map_longitude}
                onChange={(e) => setSettings((s) => ({ ...s, map_longitude: e.target.value }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">Facebook URL</label>
            <input
              type="url"
              value={settings.facebook_url}
              onChange={(e) => setSettings((s) => ({ ...s, facebook_url: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1">YouTube URL</label>
            <input
              type="url"
              value={settings.youtube_url}
              onChange={(e) => setSettings((s) => ({ ...s, youtube_url: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
        </AdminCard>

        {/* System Controls */}
        <AdminCard className="p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink border-b border-border pb-2.5">
            {t("Publishing & Banner Controls", "प्रकाशन नियन्त्रण")}
          </h2>
          <ToggleSwitch
            checked={settings.has_sample_content}
            onChange={(v) => setSettings((s) => ({ ...s, has_sample_content: v }))}
            label={t("Show Public Sample Content Banner", "नमूना सामग्री सूचना ब्यानर देखाउनुहोस्")}
            hint={t(
              "Displays a notice banner at the top of the public website while placeholder data is active.",
              "वेबसाइटमा नमूना सामग्री छ भनी आगन्तुकलाई जानकारी दिन्छ।",
            )}
          />
          <div className="rounded-xl border border-border bg-bg/70 p-4 text-xs text-ink-muted space-y-1">
            <p className="font-semibold text-ink">Next.js Frontend Admin Architecture</p>
            <p>
              This admin panel lives completely inside Next.js (<code className="text-crimson">/admin</code>) and is ready to
              connect to REST/JWT endpoints whenever you want to wire live mutations.
            </p>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
