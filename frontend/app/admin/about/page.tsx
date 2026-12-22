"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { PlusIcon, TrashIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, BilingualTabs } from "@/components/admin/AdminUI";
import {
  INITIAL_MILESTONES,
  INITIAL_OBJECTIVES,
  type AdminMilestone,
  type AdminObjective,
} from "@/lib/admin-mock-data";

export default function AdminAboutPage() {
  const { t, notify } = useAdmin();
  const [tab, setTab] = useState<"overview" | "objectives" | "milestones">("overview");
  const [editLang, setEditLang] = useState<"ne" | "en">("ne");

  const [formedYear, setFormedYear] = useState(2043);
  const [historyNe, setHistoryNe] = useState(
    "वि.सं. २०४३ सालमा स्थापित विन्ध्यवासिनी धार्मिक क्षेत्र विकास समितिले पोखराको ऐतिहासिक धार्मिक धरोहर संरक्षण र सामाजिक सेवामा निरन्तर योगदान पुर्‍याउँदै आएको छ।",
  );
  const [historyEn, setHistoryEn] = useState(
    "Established in 2043 BS (1986 AD), Bindhyabasini Religious Area Development Committee preserves Pokhara's historic shrine and operates community welfare programs.",
  );

  const [objectives, setObjectives] = useState<AdminObjective[]>(INITIAL_OBJECTIVES);
  const [milestones, setMilestones] = useState<AdminMilestone[]>(INITIAL_MILESTONES);

  function addObjective() {
    setObjectives((prev) => [
      ...prev,
      {
        id: Date.now(),
        text_ne: "नयाँ उद्देश्य यहाँ लेख्नुहोस्…",
        text_en: "Write new objective here…",
        order: prev.length + 1,
      },
    ]);
    notify(t("New objective row added.", "नयाँ उद्देश्य थपियो।"), "info");
  }

  function addMilestone() {
    setMilestones((prev) => [
      ...prev,
      {
        id: Date.now(),
        year_bs: 2083,
        title_ne: "नयाँ ऐतिहासिक उपलब्धि",
        title_en: "New Historical Milestone",
        description_ne: "विवरण लेख्नुहोस्…",
        description_en: "Add milestone details…",
      },
    ]);
    notify(t("Milestone added to timeline.", "नयाँ कोसेढुङ्गा थपियो।"), "info");
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("About & History", "परिचय र इतिहास")}
        subtitle={t(
          "Maintain the committee's founding history, core objectives, and BS timeline milestones.",
          "समितिको स्थापना इतिहास, मुख्य उद्देश्यहरू र ऐतिहासिक समयरेखा व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={() => notify(t("About page changes saved.", "परिचय पृष्ठ सुरक्षित गरियो।"))}
            className="rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            {t("Save Changes", "सुरक्षित गर्नुहोस्")}
          </button>
        }
      />

      <div className="inline-flex flex-wrap rounded-xl border border-border bg-surface-muted p-1">
        {(
          [
            { id: "overview", en: "Samiti History", ne: "समितिको इतिहास" },
            { id: "objectives", en: `Objectives (${objectives.length})`, ne: `उद्देश्यहरू (${objectives.length})` },
            { id: "milestones", en: `Timeline (${milestones.length})`, ne: `समयरेखा (${milestones.length})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              tab === item.id ? "bg-surface text-crimson shadow-xs" : "text-ink-muted hover:text-ink"
            }`}
          >
            {t(item.en, item.ne)}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <BilingualTabs active={editLang} onChange={setEditLang} />
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-ink-muted">Formed Year (BS):</label>
              <input
                type="number"
                value={formedYear}
                onChange={(e) => setFormedYear(Number(e.target.value) || 2043)}
                className="w-24 rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-sm font-semibold text-ink"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              {editLang === "ne" ? "समितिको इतिहास (नेपाली)" : "History of the Samiti (English)"}
            </label>
            <textarea
              rows={7}
              value={editLang === "ne" ? historyNe : historyEn}
              onChange={(e) => (editLang === "ne" ? setHistoryNe(e.target.value) : setHistoryEn(e.target.value))}
              className="w-full rounded-lg border border-border bg-bg/60 px-4 py-3 text-sm text-ink"
            />
          </div>
        </AdminCard>
      )}

      {tab === "objectives" && (
        <div className="space-y-3">
          {objectives.map((obj, idx) => (
            <AdminCard key={obj.id} className="p-4 flex flex-col sm:flex-row gap-3 items-start">
              <span className="h-7 w-7 rounded-full bg-crimson-soft text-crimson font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                {idx + 1}
              </span>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                <textarea
                  rows={2}
                  value={obj.text_ne}
                  onChange={(e) =>
                    setObjectives((prev) => prev.map((x) => (x.id === obj.id ? { ...x, text_ne: e.target.value } : x)))
                  }
                  className="w-full rounded-lg border border-border bg-bg/60 px-3 py-2 text-sm text-ink"
                />
                <textarea
                  rows={2}
                  value={obj.text_en}
                  onChange={(e) =>
                    setObjectives((prev) => prev.map((x) => (x.id === obj.id ? { ...x, text_en: e.target.value } : x)))
                  }
                  className="w-full rounded-lg border border-border bg-bg/60 px-3 py-2 text-sm text-ink"
                />
              </div>
              <button
                type="button"
                onClick={() => setObjectives((prev) => prev.filter((x) => x.id !== obj.id))}
                className="rounded-lg p-2 text-ink-muted hover:bg-red-50 hover:text-red-700"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </AdminCard>
          ))}
          <button
            type="button"
            onClick={addObjective}
            className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-crimson/40 bg-crimson-soft/40 px-4 py-2.5 text-xs font-semibold text-crimson hover:bg-crimson-soft"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("Add Objective", "नयाँ उद्देश्य थप्नुहोस्")}</span>
          </button>
        </div>
      )}

      {tab === "milestones" && (
        <div className="space-y-4">
          {milestones.map((m) => (
            <AdminCard key={m.id} className="p-5 flex flex-col md:flex-row gap-4 items-start">
              <div className="w-24 shrink-0">
                <label className="block text-[11px] font-semibold uppercase text-ink-muted mb-1">Year (BS)</label>
                <input
                  type="number"
                  value={m.year_bs}
                  onChange={(e) =>
                    setMilestones((prev) =>
                      prev.map((x) => (x.id === m.id ? { ...x, year_bs: Number(e.target.value) || 2043 } : x)),
                    )
                  }
                  className="w-full rounded-lg border border-saffron-border/50 bg-saffron-light/50 px-3 py-1.5 text-sm font-bold text-crimson"
                />
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                <div className="space-y-2">
                  <input
                    type="text"
                    value={m.title_ne}
                    onChange={(e) =>
                      setMilestones((prev) => prev.map((x) => (x.id === m.id ? { ...x, title_ne: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-sm font-semibold text-ink"
                  />
                  <textarea
                    rows={2}
                    value={m.description_ne}
                    onChange={(e) =>
                      setMilestones((prev) =>
                        prev.map((x) => (x.id === m.id ? { ...x, description_ne: e.target.value } : x)),
                      )
                    }
                    className="w-full rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-xs text-ink-muted"
                  />
                </div>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={m.title_en}
                    onChange={(e) =>
                      setMilestones((prev) => prev.map((x) => (x.id === m.id ? { ...x, title_en: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-sm font-semibold text-ink"
                  />
                  <textarea
                    rows={2}
                    value={m.description_en}
                    onChange={(e) =>
                      setMilestones((prev) =>
                        prev.map((x) => (x.id === m.id ? { ...x, description_en: e.target.value } : x)),
                      )
                    }
                    className="w-full rounded-lg border border-border bg-bg/60 px-3 py-1.5 text-xs text-ink-muted"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMilestones((prev) => prev.filter((x) => x.id !== m.id))}
                className="rounded-lg p-2 text-ink-muted hover:bg-red-50 hover:text-red-700"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </AdminCard>
          ))}
          <button
            type="button"
            onClick={addMilestone}
            className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-crimson/40 bg-crimson-soft/40 px-4 py-2.5 text-xs font-semibold text-crimson hover:bg-crimson-soft"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("Add Timeline Milestone", "नयाँ कोसेढुङ्गा थप्नुहोस्")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
