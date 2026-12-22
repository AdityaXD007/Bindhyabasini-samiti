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
import { INITIAL_COMMITTEE, type AdminCommitteeMember } from "@/lib/admin-mock-data";

const EMPTY_MEMBER: Omit<AdminCommitteeMember, "id"> = {
  name_ne: "",
  name_en: "",
  position_ne: "",
  position_en: "",
  tenure_start_bs: "2080-04-01",
  tenure_end_bs: "",
  bio_ne: "",
  bio_en: "",
  display_order: 10,
  is_current: true,
  is_published: true,
};

export default function AdminCommitteePage() {
  const { t, notify } = useAdmin();
  const [members, setMembers] = useState<AdminCommitteeMember[]>(INITIAL_COMMITTEE);
  const [filter, setFilter] = useState<"all" | "current" | "former">("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<AdminCommitteeMember, "id">>(EMPTY_MEMBER);
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const visible = members.filter((m) => {
    if (filter === "current") return m.is_current;
    if (filter === "former") return !m.is_current;
    return true;
  });

  function openNew() {
    setEditingId(null);
    setForm({ ...EMPTY_MEMBER, display_order: members.length + 1 });
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function openEdit(m: AdminCommitteeMember) {
    setEditingId(m.id);
    const { id: _id, ...rest } = m;
    void _id;
    setForm(rest);
    setEditLang("ne");
    setDrawerOpen(true);
  }

  function handleSave() {
    if (!form.name_ne.trim() && !form.name_en.trim()) {
      notify(t("Enter member name.", "सदस्यको नाम लेख्नुहोस्।"), "warning");
      return;
    }
    if (editingId) {
      setMembers((prev) => prev.map((m) => (m.id === editingId ? { ...form, id: editingId } : m)));
      notify(t("Committee member updated.", "सदस्य विवरण अद्यावधिक गरियो।"));
    } else {
      setMembers((prev) => [...prev, { ...form, id: Date.now() }]);
      notify(t("Committee member added.", "नयाँ सदस्य थपियो।"));
    }
    setDrawerOpen(false);
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Committee Members", "कार्यसमिति सदस्यहरू")}
        subtitle={t(
          "Manage current executive committee and former office bearers with BS tenure dates.",
          "वर्तमान तथा पूर्व कार्यसमिति पदाधिकारीहरूको विवरण र कार्यकाल व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("Add Member", "सदस्य थप्नुहोस्")}</span>
          </button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", en: `All (${members.length})`, ne: `सबै (${members.length})` },
            {
              id: "current",
              en: `Current (${members.filter((m) => m.is_current).length})`,
              ne: `वर्तमान (${members.filter((m) => m.is_current).length})`,
            },
            {
              id: "former",
              en: `Former (${members.filter((m) => !m.is_current).length})`,
              ne: `पूर्व (${members.filter((m) => !m.is_current).length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold border ${
              filter === tab.id ? "bg-crimson text-white border-crimson" : "bg-surface text-ink-muted border-border"
            }`}
          >
            {t(tab.en, tab.ne)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visible.map((m) => {
          const initials = (m.name_en || m.name_ne)
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0])
            .join("")
            .toUpperCase();
          return (
            <AdminCard key={m.id} className="p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="h-12 w-12 rounded-full bg-crimson-soft border border-crimson/25 flex items-center justify-center font-serif text-base font-bold text-crimson shrink-0">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-bold text-ink truncate">{m.name_ne}</h3>
                      <p className="text-xs text-ink-muted truncate">{m.name_en}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-ink-muted">#{m.display_order}</span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-crimson">
                    {m.position_ne} • {m.position_en}
                  </p>
                </div>
              </div>

              <p className="text-xs text-ink-muted line-clamp-2">{t(m.bio_en, m.bio_ne)}</p>

              <div className="flex items-center justify-between pt-3 border-t border-border/70">
                <div className="flex items-center gap-2">
                  <StatusBadge tone={m.is_current ? "emerald" : "neutral"}>
                    {m.is_current ? t("Current", "वर्तमान") : t("Former", "पूर्व")}
                  </StatusBadge>
                  <span className="text-[11px] text-ink-muted">
                    BS {m.tenure_start_bs}
                    {m.tenure_end_bs ? ` – ${m.tenure_end_bs}` : " – Present"}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-crimson"
                  >
                    <EditIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMembers((prev) => prev.filter((x) => x.id !== m.id));
                      notify(t("Member removed.", "सदस्य हटाइयो।"), "warning");
                    }}
                    className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={editingId ? t("Edit Member", "सदस्य सम्पादन") : t("Add Committee Member", "नयाँ सदस्य")}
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
              {t("Save Member", "सुरक्षित गर्नुहोस्")}
            </button>
          </>
        }
      >
        <BilingualTabs active={editLang} onChange={setEditLang} />
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "नाम (नेपाली)" : "Full Name (English)"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.name_ne : form.name_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, name_ne: e.target.value } : { ...f, name_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "पद (नेपाली)" : "Position / Role (English)"}
            </label>
            <input
              type="text"
              value={editLang === "ne" ? form.position_ne : form.position_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, position_ne: e.target.value } : { ...f, position_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "संक्षिप्त परिचय" : "Short Biography"}
            </label>
            <textarea
              rows={3}
              value={editLang === "ne" ? form.bio_ne : form.bio_en}
              onChange={(e) =>
                setForm((f) =>
                  editLang === "ne" ? { ...f, bio_ne: e.target.value } : { ...f, bio_en: e.target.value },
                )
              }
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Tenure Start (BS)", "कार्यकाल सुरु (वि.सं.)")}
              </label>
              <input
                type="text"
                value={form.tenure_start_bs}
                onChange={(e) => setForm((f) => ({ ...f, tenure_start_bs: e.target.value }))}
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                {t("Tenure End (BS)", "कार्यकाल अन्त्य")}
              </label>
              <input
                type="text"
                value={form.tenure_end_bs}
                onChange={(e) => setForm((f) => ({ ...f, tenure_end_bs: e.target.value }))}
                placeholder="Blank if ongoing"
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-border">
            <ToggleSwitch
              checked={form.is_current}
              onChange={(v) => setForm((f) => ({ ...f, is_current: v }))}
              label={t("Current Committee Member", "वर्तमान कार्यसमिति सदस्य")}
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
