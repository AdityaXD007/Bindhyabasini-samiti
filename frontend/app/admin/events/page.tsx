"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { CalendarIcon, EditIcon, PlusIcon, TrashIcon } from "@/components/admin/AdminIcons";
import {
  AdminCard,
  AdminPageHeader,
  BilingualTabs,
  SlideOver,
  StatusBadge,
  ToggleSwitch,
} from "@/components/admin/AdminUI";
import { INITIAL_EVENTS, type AdminEvent } from "@/lib/admin-mock-data";

const EMPTY_EVENT: Omit<AdminEvent, "id"> = {
  slug: "",
  title_ne: "",
  title_en: "",
  description_ne: "",
  description_en: "",
  start_date: "2027-01-15",
  start_date_bs: "2083-10-01",
  end_date: "",
  end_date_bs: "",
  venue_ne: "श्री विन्ध्यवासिनी मन्दिर परिसर, पोखरा-२",
  venue_en: "Shree Bindhyabasini Temple Premises, Pokhara-2",
  is_featured: true,
  is_navadurga: false,
  is_published: true,
  is_upcoming: true,
};

export default function AdminEventsPage() {
  const { t, notify } = useAdmin();
  const [events, setEvents] = useState<AdminEvent[]>(INITIAL_EVENTS);
  const [tab, setTab] = useState<"all" | "upcoming" | "past" | "navadurga">("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<AdminEvent, "id">>(EMPTY_EVENT);
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      if (tab === "upcoming") return ev.is_upcoming;
      if (tab === "past") return !ev.is_upcoming;
      if (tab === "navadurga") return ev.is_navadurga;
      return true;
    });
  }, [events, tab]);

  function openNew() {
    setEditingId(null);
    setForm(EMPTY_EVENT);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function openEdit(ev: AdminEvent) {
    setEditingId(ev.id);
    const { id: _id, ...rest } = ev;
    void _id;
    setForm(rest);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function handleSave() {
    if (!form.title_ne.trim() && !form.title_en.trim()) {
      notify(t("Please provide an event title.", "कृपया कार्यक्रमको शीर्षक लेख्नुहोस्।"), "warning");
      return;
    }
    if (editingId) {
      setEvents((prev) => prev.map((e) => (e.id === editingId ? { ...form, id: editingId } : e)));
      notify(t("Event updated.", "कार्यक्रम अद्यावधिक गरियो।"));
    } else {
      setEvents((prev) => [{ ...form, id: Date.now() }, ...prev]);
      notify(t("Event scheduled.", "नयाँ कार्यक्रम थपियो।"));
    }
    setDrawerOpen(false);
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Events & Festivals", "कार्यक्रम र महोत्सव")}
        subtitle={t(
          "Manage religious festivals, Navadurga Mahotsav highlights, and BS calendar schedules.",
          "धार्मिक मेला, नवदुर्गा महोत्सव र वि.सं. पात्रो अनुसारका कार्यक्रमहरू व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("New Event", "नयाँ कार्यक्रम")}</span>
          </button>
        }
      />

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", en: "All Events", ne: "सबै कार्यक्रम" },
            { id: "upcoming", en: "Upcoming", ne: "आगामी" },
            { id: "past", en: "Past", ne: "सम्पन्न" },
            { id: "navadurga", en: "Navadurga Mahotsav", ne: "नवदुर्गा महोत्सव" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors ${
              tab === item.id
                ? "bg-crimson text-white border-crimson"
                : "bg-surface text-ink-muted border-border hover:text-ink"
            }`}
          >
            {t(item.en, item.ne)}
          </button>
        ))}
      </div>

      {/* Event cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ev) => (
          <AdminCard key={ev.id} className="p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <StatusBadge tone={ev.is_upcoming ? "emerald" : "neutral"}>
                    {ev.is_upcoming ? t("Upcoming", "आगामी") : t("Past", "सम्पन्न")}
                  </StatusBadge>
                  {ev.is_navadurga && <StatusBadge tone="crimson">Navadurga Mahotsav</StatusBadge>}
                  {ev.is_featured && <StatusBadge tone="saffron">{t("Homepage", "मुख्य पृष्ठ")}</StatusBadge>}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(ev)}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-crimson"
                  >
                    <EditIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEvents((prev) => prev.filter((x) => x.id !== ev.id));
                      notify(t("Event deleted.", "कार्यक्रम हटाइयो।"), "warning");
                    }}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-lg font-bold text-ink">{ev.title_ne}</h3>
                <p className="text-xs font-medium text-ink-muted">{ev.title_en}</p>
              </div>

              <p className="text-sm text-ink-muted line-clamp-2">{t(ev.description_en, ev.description_ne)}</p>
            </div>

            <div className="pt-3 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <CalendarIcon className="h-4 w-4 text-crimson" />
                BS {ev.start_date_bs}
                {ev.end_date_bs ? ` – ${ev.end_date_bs}` : ""}
              </span>
              <span className="truncate max-w-[220px]">📍 {t(ev.venue_en, ev.venue_ne)}</span>
            </div>
          </AdminCard>
        ))}
      </div>

      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? t("Edit Event", "कार्यक्रम सम्पादन") : t("Schedule Event", "नयाँ कार्यक्रम")}
        footer={
          <>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink"
            >
              {t("Cancel", "रद्द")}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-crimson px-5 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              {t("Save Event", "सुरक्षित गर्नुहोस्")}
            </button>
          </>
        }
      >
        <BilingualTabs active={editLang} onChange={setEditLang} />

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "कार्यक्रमको नाम (नेपाली)" : "Event Title (English)"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.title_ne : form.title_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, title_ne: e.target.value } : { ...f, title_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "स्थान (नेपाली)" : "Venue (English)"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.venue_ne : form.venue_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, venue_ne: e.target.value } : { ...f, venue_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "विवरण (नेपाली)" : "Description (English)"}
            </label>
            <textarea
              rows={4}
              value={editLang === "ne" ? form.description_ne : form.description_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne"
                    ? { ...f, description_ne: e.target.value }
                    : { ...f, description_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Start Date (BS)", "सुरु मिति (वि.सं.)")}
              </label>
              <input
                type="text"
                value={form.start_date_bs}
                onChange={(e) => setForm((f) => ({ ...f, start_date_bs: e.target.value }))}
                placeholder="2083-10-01"
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("End Date (BS, optional)", "अन्त्य मिति (ऐच्छिक)")}
              </label>
              <input
                type="text"
                value={form.end_date_bs}
                onChange={(e) => setForm((f) => ({ ...f, end_date_bs: e.target.value }))}
                placeholder="Leave blank for 1-day event"
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            <ToggleSwitch
              checked={form.is_featured}
              onChange={(v) => setForm((f) => ({ ...f, is_featured: v }))}
              label={t("Show on homepage", "मुख्य पृष्ठमा देखाउनुहोस्")}
            />
            <ToggleSwitch
              checked={form.is_navadurga}
              onChange={(v) => setForm((f) => ({ ...f, is_navadurga: v }))}
              label={t("Navadurga Mahotsav Spotlight", "नवदुर्गा महोत्सव विशेष")}
              hint={t("Highlights this festival in the homepage Navadurga banner.", "दशैं विशेष ब्यानरमा देखाइन्छ।")}
            />
            <ToggleSwitch
              checked={form.is_published}
              onChange={(v) => setForm((f) => ({ ...f, is_published: v }))}
              label={t("Published", "प्रकाशित")}
            />
          </div>
        </div>
      </SlideOver>
    </div>
  );
}
