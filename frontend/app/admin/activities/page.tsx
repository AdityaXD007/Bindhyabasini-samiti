"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { EditIcon, PlusIcon, TrashIcon } from "@/components/admin/AdminIcons";
import {
  AdminCard,
  AdminPageHeader,
  BilingualTabs,
  SlideOver,
  StatusBadge,
  ToggleSwitch,
} from "@/components/admin/AdminUI";
import { INITIAL_ACTIVITIES, type AdminActivity } from "@/lib/admin-mock-data";

const CATEGORY_LABELS: Record<AdminActivity["category"], { en: string; ne: string; tone: "emerald" | "crimson" | "saffron" | "neutral" }> = {
  social: { en: "Social Service", ne: "सामाजिक सेवा", tone: "emerald" },
  religious: { en: "Religious & Cultural", ne: "धार्मिक तथा सांस्कृतिक", tone: "crimson" },
  development: { en: "Area Development", ne: "क्षेत्र विकास", tone: "saffron" },
  other: { en: "Other", ne: "अन्य", tone: "neutral" },
};

const EMPTY_ACTIVITY: Omit<AdminActivity, "id"> = {
  slug: "",
  title_ne: "",
  title_en: "",
  category: "social",
  summary_ne: "",
  summary_en: "",
  body_ne: "",
  body_en: "",
  is_featured: false,
  is_published: true,
  display_order: 10,
};

export default function AdminActivitiesPage() {
  const { t, notify } = useAdmin();
  const [items, setItems] = useState<AdminActivity[]>(INITIAL_ACTIVITIES);
  const [cat, setCat] = useState<"all" | AdminActivity["category"]>("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<AdminActivity, "id">>(EMPTY_ACTIVITY);
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const visible = items.filter((a) => cat === "all" || a.category === cat);

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_ACTIVITY, display_order: items.length + 1 });
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function openEdit(item: AdminActivity) {
    setEditingId(item.id);
    const { id: _id, ...rest } = item;
    void _id;
    setForm(rest);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function handleSave() {
    if (!form.title_ne.trim() && !form.title_en.trim()) {
      notify(t("Enter an activity title.", "कृपया शीर्षक लेख्नुहोस्।"), "warning");
      return;
    }
    if (editingId) {
      setItems((prev) => prev.map((a) => (a.id === editingId ? { ...form, id: editingId } : a)));
      notify(t("Activity updated.", "गतिविधि अद्यावधिक गरियो।"));
    } else {
      setItems((prev) => [...prev, { ...form, id: Date.now() }]);
      notify(t("Activity added.", "नयाँ गतिविधि थपियो।"));
    }
    setDrawerOpen(false);
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Activities & Programs", "गतिविधि र कार्यक्रमहरू")}
        subtitle={t(
          "Showcase social welfare, religious rituals, and religious area development projects.",
          "सामाजिक सेवा, धार्मिक अनुष्ठान र क्षेत्र विकासका कार्यहरू व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("Add Activity", "गतिविधि थप्नुहोस्")}</span>
          </button>
        }
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCat("all")}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold border ${
            cat === "all" ? "bg-crimson text-white border-crimson" : "bg-surface text-ink-muted border-border"
          }`}
        >
          {t("All", "सबै")} ({items.length})
        </button>
        {(Object.keys(CATEGORY_LABELS) as AdminActivity["category"][]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCat(key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold border ${
              cat === key ? "bg-crimson text-white border-crimson" : "bg-surface text-ink-muted border-border"
            }`}
          >
            {t(CATEGORY_LABELS[key].en, CATEGORY_LABELS[key].ne)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((item) => {
          const meta = CATEGORY_LABELS[item.category];
          return (
            <AdminCard key={item.id} className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <StatusBadge tone={meta.tone}>{t(meta.en, meta.ne)}</StatusBadge>
                    {item.is_featured && <StatusBadge tone="saffron">{t("Featured", "मुख्य पृष्ठ")}</StatusBadge>}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-crimson"
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setItems((prev) => prev.filter((x) => x.id !== item.id));
                        notify(t("Activity removed.", "गतिविधि हटाइयो।"), "warning");
                      }}
                      className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-ink">{item.title_ne}</h3>
                  <p className="text-xs text-ink-muted">{item.title_en}</p>
                </div>
                <p className="text-sm text-ink-muted">{t(item.summary_en, item.summary_ne)}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border/70 text-xs text-ink-muted">
                <span>{t(`Display order: #${item.display_order}`, `क्रम संख्या: #${item.display_order}`)}</span>
                <StatusBadge tone={item.is_published ? "emerald" : "amber"}>
                  {item.is_published ? t("Published", "प्रकाशित") : t("Hidden", "लुकाइएको")}
                </StatusBadge>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? t("Edit Activity", "गतिविधि सम्पादन") : t("New Activity", "नयाँ गतिविधि")}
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
              {t("Save Activity", "सुरक्षित गर्नुहोस्")}
            </button>
          </>
        }
      >
        <BilingualTabs active={editLang} onChange={setEditLang} />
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
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "छोटो सारांश" : "Short Summary"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.summary_ne : form.summary_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, summary_ne: e.target.value } : { ...f, summary_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "विस्तृत विवरण" : "Details (Markdown)"}
            </label>
            <textarea
              rows={4}
              value={editLang === "ne" ? form.body_ne : form.body_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, body_ne: e.target.value } : { ...f, body_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Category", "प्रकार")}
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as AdminActivity["category"] }))}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink"
              >
                <option value="social">Social service</option>
                <option value="religious">Religious & cultural</option>
                <option value="development">Area development</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Display Order", "क्रम संख्या")}
              </label>
              <input
                type="number"
                value={form.display_order}
                onChange={(e) => setForm((f) => ({ ...f, display_order: Number(e.target.value) || 0 }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-border">
            <ToggleSwitch
              checked={form.is_featured}
              onChange={(v) => setForm((f) => ({ ...f, is_featured: v }))}
              label={t("Show on home page", "मुख्य पृष्ठमा देखाउनुहोस्")}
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
