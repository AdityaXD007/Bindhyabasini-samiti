"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { EditIcon, PlusIcon, TrashIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, BilingualTabs, SlideOver, StatusBadge } from "@/components/admin/AdminUI";
import { INITIAL_DEITIES, type AdminDeity } from "@/lib/admin-mock-data";

export default function AdminTemplePage() {
  const { t, notify } = useAdmin();
  const [section, setSection] = useState<"info" | "deities">("info");
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const [temple, setTemple] = useState({
    darshan_hours_ne: "बिहान ५:०० बजे देखि बेलुका ७:३० बजे सम्म (दैनिक खुला)",
    darshan_hours_en: "5:00 AM – 7:30 PM Daily (Morning & Evening Aarti)",
    history_ne: "पोखराको मिरुवा पहाडको थुम्कोमा अवस्थित श्री विन्ध्यवासिनी मन्दिर १७ औँ शताब्दीमा स्थापना भएको ऐतिहासिक शक्तिपीठ हो।",
    history_en: "Perched atop Miruwa hill in Pokhara-2, Shree Bindhyabasini Temple is a revered 17th-century Shakti Peetha overlooking the Annapurna range.",
    visiting_info_ne: "मन्दिर परिसरमा ज्येष्ठ नागरिक तथा अपाङ्गता भएका भक्तजनका लागि लिफ्ट तथा विश्राम कक्षको व्यवस्था छ।",
    visiting_info_en: "Elevator access for senior citizens and differently-abled devotees is available from the southern gate.",
    etiquette_ne: "मन्दिर परिसरमा शान्त वातावरण कायम राख्नुहोस्, जुत्ता-चप्पल तोकिएको स्थानमा राख्नुहोस् र गर्भगृहभित्र फोटोग्राफी निषेध छ।",
    etiquette_en: "Please remove footwear at the designated rack, maintain silence near the sanctum, and refrain from photography inside the inner shrine.",
  });

  const [deities, setDeities] = useState<AdminDeity[]>(INITIAL_DEITIES);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingDeity, setEditingDeity] = useState<AdminDeity | null>(null);
  const [deityForm, setDeityForm] = useState({ name_ne: "", name_en: "", description_ne: "", description_en: "", order: 5 });

  function openNewDeity() {
    setEditingDeity(null);
    setDeityForm({ name_ne: "", name_en: "", description_ne: "", description_en: "", order: deities.length + 1 });
    setDrawerOpen(true);
  }

  function openEditDeity(d: AdminDeity) {
    setEditingDeity(d);
    setDeityForm({
      name_ne: d.name_ne,
      name_en: d.name_en,
      description_ne: d.description_ne,
      description_en: d.description_en,
      order: d.order,
    });
    setDrawerOpen(true);
  }

  function saveDeity() {
    if (!deityForm.name_ne.trim() && !deityForm.name_en.trim()) {
      notify(t("Enter deity name.", "देवीदेवताको नाम लेख्नुहोस्।"), "warning");
      return;
    }
    if (editingDeity) {
      setDeities((prev) => prev.map((d) => (d.id === editingDeity.id ? { ...d, ...deityForm } : d)));
      notify(t("Deity updated.", "विवरण अद्यावधिक गरियो।"));
    } else {
      setDeities((prev) => [...prev, { id: Date.now(), ...deityForm, is_published: true }]);
      notify(t("Deity added.", "नयाँ देवीदेवता थपियो।"));
    }
    setDrawerOpen(false);
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Temple & Deities", "मन्दिर र देवीदेवता")}
        subtitle={t(
          "Edit darshan hours, temple history, visitor etiquette, and shrines within the premises.",
          "दर्शन समय, मन्दिरको इतिहास, दर्शनार्थी आचारसंहिता र परिसरका देवीदेवता व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          section === "deities" ? (
            <button
              type="button"
              onClick={openNewDeity}
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              <PlusIcon className="h-4 w-4" />
              <span>{t("Add Deity", "देवीदेवता थप्नुहोस्")}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => notify(t("Temple page saved and queued for revalidation.", "मन्दिर पृष्ठ सुरक्षित गरियो।"))}
              className="rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              {t("Save Temple Page", "पृष्ठ सुरक्षित गर्नुहोस्")}
            </button>
          )
        }
      />

      <div className="inline-flex rounded-xl border border-border bg-surface-muted p-1">
        <button
          type="button"
          onClick={() => setSection("info")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            section === "info" ? "bg-surface text-crimson shadow-xs" : "text-ink-muted hover:text-ink"
          }`}
        >
          {t("Temple Information (Singleton)", "मन्दिर जानकारी")}
        </button>
        <button
          type="button"
          onClick={() => setSection("deities")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            section === "deities" ? "bg-surface text-crimson shadow-xs" : "text-ink-muted hover:text-ink"
          }`}
        >
          {t(`Deities & Shrines (${deities.length})`, `देवीदेवताहरू (${deities.length})`)}
        </button>
      </div>

      {section === "info" ? (
        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <BilingualTabs active={editLang} onChange={setEditLang} />
            <StatusBadge tone="saffron">Singleton Model • pk=1</StatusBadge>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {editLang === "ne" ? "दर्शन समय (नेपाली)" : "Opening / Darshan Hours (English)"}
              </label>
              <input
                type="text"
                value={editLang === "ne" ? temple.darshan_hours_ne : temple.darshan_hours_en}
                onChange={(e) =>
                  setTemple((prev) =>
                    editLang === "ne" ? { ...prev, darshan_hours_ne: e.target.value } : { ...prev, darshan_hours_en: e.target.value },
                  )
                }
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {editLang === "ne" ? "मन्दिरको संक्षिप्त इतिहास" : "Brief History (Markdown)"}
              </label>
              <textarea
                rows={4}
                value={editLang === "ne" ? temple.history_ne : temple.history_en}
                onChange={(e) =>
                  setTemple((prev) =>
                    editLang === "ne" ? { ...prev, history_ne: e.target.value } : { ...prev, history_en: e.target.value },
                  )
                }
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                  {editLang === "ne" ? "दर्शनार्थी जानकारी" : "Visiting Information"}
                </label>
                <textarea
                  rows={4}
                  value={editLang === "ne" ? temple.visiting_info_ne : temple.visiting_info_en}
                  onChange={(e) =>
                    setTemple((prev) =>
                      editLang === "ne"
                        ? { ...prev, visiting_info_ne: e.target.value }
                        : { ...prev, visiting_info_en: e.target.value },
                    )
                  }
                  className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                  {editLang === "ne" ? "मन्दिर आचारसंहिता" : "Etiquette & Guidance"}
                </label>
                <textarea
                  rows={4}
                  value={editLang === "ne" ? temple.etiquette_ne : temple.etiquette_en}
                  onChange={(e) =>
                    setTemple((prev) =>
                      editLang === "ne" ? { ...prev, etiquette_ne: e.target.value } : { ...prev, etiquette_en: e.target.value },
                    )
                  }
                  className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
                />
              </div>
            </div>
          </div>
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {deities.map((d) => (
            <AdminCard key={d.id} className="p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron">Shrine #{d.order}</span>
                  <h3 className="font-serif text-lg font-bold text-ink">{d.name_ne}</h3>
                  <p className="text-xs text-ink-muted">{d.name_en}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditDeity(d)}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-crimson"
                  >
                    <EditIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeities((prev) => prev.filter((x) => x.id !== d.id));
                      notify(t("Deity removed.", "हटाइयो।"), "warning");
                    }}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-ink-muted">{t(d.description_en, d.description_ne)}</p>
            </AdminCard>
          ))}
        </div>
      )}

      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingDeity ? t("Edit Deity", "देवीदेवता सम्पादन") : t("Add Deity", "नयाँ देवीदेवता")}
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
              onClick={saveDeity}
              className="rounded-lg bg-crimson px-5 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              {t("Save", "सुरक्षित गर्नुहोस्")}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Name (Nepali)</label>
            <input
              type="text"
              value={deityForm.name_ne}
              onChange={(e) => setDeityForm((f) => ({ ...f, name_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Name (English)</label>
            <input
              type="text"
              value={deityForm.name_en}
              onChange={(e) => setDeityForm((f) => ({ ...f, name_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Description (Nepali)</label>
            <textarea
              rows={3}
              value={deityForm.description_ne}
              onChange={(e) => setDeityForm((f) => ({ ...f, description_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Description (English)</label>
            <textarea
              rows={3}
              value={deityForm.description_en}
              onChange={(e) => setDeityForm((f) => ({ ...f, description_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
        </div>
      </SlideOver>
    </div>
  );
}
