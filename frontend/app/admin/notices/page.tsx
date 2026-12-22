"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { EditIcon, PinIcon, PlusIcon, SearchIcon, TrashIcon, UploadIcon } from "@/components/admin/AdminIcons";
import {
  AdminCard,
  AdminPageHeader,
  BilingualTabs,
  SlideOver,
  StatusBadge,
  ToggleSwitch,
} from "@/components/admin/AdminUI";
import { INITIAL_NOTICES, type AdminNotice } from "@/lib/admin-mock-data";

const EMPTY_NOTICE: Omit<AdminNotice, "id"> = {
  slug: "",
  title_ne: "",
  title_en: "",
  category: "notice",
  body_ne: "",
  body_en: "",
  published_date: "2026-12-21",
  published_date_bs: "2083-09-06",
  is_pinned: false,
  is_published: true,
  attachments: [],
};

export default function AdminNoticesPage() {
  const { t, notify } = useAdmin();
  const [items, setItems] = useState<AdminNotice[]>(INITIAL_NOTICES);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<"all" | "notice" | "news">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<AdminNotice, "id">>(EMPTY_NOTICE);
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (catFilter !== "all" && item.category !== catFilter) return false;
      if (statusFilter === "published" && !item.is_published) return false;
      if (statusFilter === "draft" && item.is_published) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.title_en.toLowerCase().includes(q) ||
          item.title_ne.toLowerCase().includes(q) ||
          item.published_date_bs.includes(q)
        );
      }
      return true;
    });
  }, [items, search, catFilter, statusFilter]);

  function openNew() {
    setEditingId(null);
    setForm(EMPTY_NOTICE);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function openEdit(item: AdminNotice) {
    setEditingId(item.id);
    const { id: _id, ...rest } = item;
    void _id;
    setForm(rest);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function handleSave() {
    if (!form.title_ne.trim() && !form.title_en.trim()) {
      notify(t("Please enter a title in Nepali or English.", "कृपया शीर्षक लेख्नुहोस्।"), "warning");
      return;
    }
    const slug =
      form.slug.trim() ||
      (form.title_en || `notice-${Date.now()}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    if (editingId) {
      setItems((prev) => prev.map((n) => (n.id === editingId ? { ...form, slug, id: editingId } : n)));
      notify(t("Notice updated.", "सूचना अद्यावधिक गरियो।"));
    } else {
      setItems((prev) => [{ ...form, slug, id: Date.now() }, ...prev]);
      notify(t("New notice published.", "नयाँ सूचना थपियो।"));
    }
    setDrawerOpen(false);
  }

  function togglePin(id: number) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, is_pinned: !n.is_pinned } : n)));
    notify(t("Pin status updated.", "पिन स्थिति परिवर्तन गरियो।"), "info");
  }

  function togglePublish(id: number) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, is_published: !n.is_published } : n)));
    notify(t("Visibility updated.", "प्रकाशन स्थिति परिवर्तन गरियो।"), "info");
  }

  function deleteItem(id: number) {
    setItems((prev) => prev.filter((n) => n.id !== id));
    notify(t("Notice removed.", "सूचना हटाइयो।"), "warning");
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Notices & News", "सूचना र समाचार")}
        subtitle={t(
          "Publish official notices, announcements, and PDF circulars in Nepali and English.",
          "आधिकारिक सूचना, समाचार र PDF परिपत्रहरू नेपाली र अङ्ग्रेजीमा प्रकाशन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark transition-colors shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("New Notice", "नयाँ सूचना")}</span>
          </button>
        }
      />

      {/* Filter toolbar */}
      <AdminCard className="p-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Filter by title or BS date…", "शीर्षक वा वि.सं. मितिले खोज्नुहोस्…")}
              className="w-full rounded-lg border border-border bg-bg/70 pl-9 pr-3 py-2 text-sm text-ink focus:border-crimson focus:bg-surface"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value as "all" | "notice" | "news")}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-ink"
            >
              <option value="all">{t("All Categories", "सबै प्रकार")}</option>
              <option value="notice">{t("Notices", "सूचना")}</option>
              <option value="news">{t("News", "समाचार")}</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | "published" | "draft")}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-ink"
            >
              <option value="all">{t("All Status", "सबै स्थिति")}</option>
              <option value="published">{t("Published", "प्रकाशित")}</option>
              <option value="draft">{t("Drafts", "मस्यौदा")}</option>
            </select>
          </div>
        </div>
      </AdminCard>

      {/* Notices table */}
      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                <th className="px-5 py-3.5">{t("Title (NE / EN)", "शीर्षक")}</th>
                <th className="px-4 py-3.5">{t("Category", "प्रकार")}</th>
                <th className="px-4 py-3.5">{t("Date (BS)", "मिति (वि.सं.)")}</th>
                <th className="px-4 py-3.5">{t("Status", "स्थिति")}</th>
                <th className="px-5 py-3.5 text-right">{t("Actions", "कार्य")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-sm">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-bg/60 transition-colors">
                  <td className="px-5 py-3.5 max-w-md">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-ink">{item.title_ne}</span>
                      {item.is_pinned && <StatusBadge tone="saffron">{t("Pinned", "पिन")}</StatusBadge>}
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 truncate">{item.title_en}</p>
                    {item.attachments.length > 0 && (
                      <span className="inline-block mt-1 text-[11px] font-medium text-crimson">
                        📎 {item.attachments.length} PDF attachment
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge tone={item.category === "notice" ? "crimson" : "neutral"}>
                      {item.category === "notice" ? t("Notice", "सूचना") : t("News", "समाचार")}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <p className="font-medium text-ink">{item.published_date_bs}</p>
                    <p className="text-xs text-ink-muted">{item.published_date}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <button type="button" onClick={() => togglePublish(item.id)}>
                      <StatusBadge tone={item.is_published ? "emerald" : "amber"}>
                        {item.is_published ? t("Published", "प्रकाशित") : t("Draft", "मस्यौदा")}
                      </StatusBadge>
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => togglePin(item.id)}
                        title={t("Toggle pin", "पिन गर्नुहोस्")}
                        className={`rounded-lg p-1.5 transition-colors ${
                          item.is_pinned
                            ? "bg-saffron-light text-saffron"
                            : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                        }`}
                      >
                        <PinIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        title={t("Edit", "सम्पादन")}
                        className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-crimson"
                      >
                        <EditIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteItem(item.id)}
                        title={t("Delete", "हटाउनुहोस्")}
                        className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-ink-muted">
                    {t("No notices match your filter.", "कुनै सूचना फेला परेन।")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {/* Bilingual Slide-over Editor */}
      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? t("Edit Notice", "सूचना सम्पादन") : t("Create Notice", "नयाँ सूचना सिर्जना")}
        subtitle={t("Supports Markdown formatting and PDF attachments", "मार्कडाउन र PDF संलग्नक समर्थित")}
        footer={
          <>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
            >
              {t("Cancel", "रद्द")}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-crimson px-5 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
            >
              {t("Save Notice", "सुरक्षित गर्नुहोस्")}
            </button>
          </>
        }
      >
        <div className="flex items-center justify-between">
          <BilingualTabs active={editLang} onChange={setEditLang} />
          <span className="text-xs text-ink-muted">
            {editLang === "ne" ? "देवनागरी सामग्री" : "English translation"}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "शीर्षक (नेपाली)" : "Title (English)"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.title_ne : form.title_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, title_ne: e.target.value } : { ...f, title_en: e.target.value },
                )
              }
              placeholder={editLang === "ne" ? "सूचनाको शीर्षक लेख्नुहोस्…" : "Enter notice title…"}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink focus:border-crimson focus:bg-surface"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "विस्तृत विवरण (Markdown)" : "Body Text (Markdown)"}
            </label>
            <textarea
              rows={6}
              value={editLang === "ne" ? form.body_ne : form.body_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, body_ne: e.target.value } : { ...f, body_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2.5 text-sm text-ink focus:border-crimson focus:bg-surface"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Category", "प्रकार")}
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as "notice" | "news" }))}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink"
              >
                <option value="notice">{t("Notice", "सूचना")}</option>
                <option value="news">{t("News", "समाचार")}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Published Date (BS)", "प्रकाशन मिति (वि.सं.)")}
              </label>
              <input
                type="text"
                value={form.published_date_bs}
                onChange={(e) => setForm((f) => ({ ...f, published_date_bs: e.target.value }))}
                placeholder="2083-09-06"
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>

          {/* PDF Attachment dropzone */}
          <div className="rounded-xl border border-dashed border-border bg-bg/60 p-4 text-center">
            <UploadIcon className="mx-auto h-6 w-6 text-crimson/70" />
            <p className="mt-1.5 text-xs font-semibold text-ink">
              {t("Attach Official PDF Circulars", "आधिकारिक PDF फाइल संलग्न गर्नुहोस्")}
            </p>
            <p className="text-[11px] text-ink-muted mt-0.5">PDF up to 10 MB • Drag & drop or click to select</p>
            {form.attachments.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {form.attachments.map((att) => (
                  <span
                    key={att.id}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    📄 {att.filename} ({att.size_kb} KB)
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            <ToggleSwitch
              checked={form.is_published}
              onChange={(v) => setForm((f) => ({ ...f, is_published: v }))}
              label={t("Published on public website", "सार्वजनिक वेबसाइटमा प्रकाशित")}
              hint={t("Untick to save as an internal draft.", "मस्यौदाको रूपमा राख्न बन्द गर्नुहोस्।")}
            />
            <ToggleSwitch
              checked={form.is_pinned}
              onChange={(v) => setForm((f) => ({ ...f, is_pinned: v }))}
              label={t("Pin to top of notices", "शीर्षमा पिन गर्नुहोस्")}
              hint={t("Pinned notices appear first on the homepage.", "पिन गरिएका सूचना अगाडि देखिन्छन्।")}
            />
          </div>
        </div>
      </SlideOver>
    </div>
  );
}
