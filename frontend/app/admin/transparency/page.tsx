"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { PlusIcon, TrashIcon, UploadIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, SlideOver, StatusBadge } from "@/components/admin/AdminUI";
import {
  INITIAL_DONATIONS,
  INITIAL_TRANSPARENCY_DOCS,
  type AdminDonationSummary,
  type AdminTransparencyDoc,
} from "@/lib/admin-mock-data";

export default function AdminTransparencyPage() {
  const { t, notify } = useAdmin();
  const [tab, setTab] = useState<"reports" | "donations">("reports");
  const [docs, setDocs] = useState<AdminTransparencyDoc[]>(INITIAL_TRANSPARENCY_DOCS);
  const [donations, setDonations] = useState<AdminDonationSummary[]>(INITIAL_DONATIONS);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [docForm, setDocForm] = useState({
    doc_type: "annual" as "annual" | "financial",
    fiscal_year: "2082/83",
    title_ne: "",
    title_en: "",
    filename: "report-2082-83.pdf",
  });

  function saveDoc() {
    if (!docForm.title_ne.trim() && !docForm.title_en.trim()) {
      notify(t("Enter report title.", "प्रतिवेदनको शीर्षक लेख्नुहोस्।"), "warning");
      return;
    }
    setDocs((prev) => [
      {
        id: Date.now(),
        doc_type: docForm.doc_type,
        fiscal_year: docForm.fiscal_year,
        title_ne: docForm.title_ne || docForm.title_en,
        title_en: docForm.title_en || docForm.title_ne,
        description_ne: "",
        description_en: "",
        filename: docForm.filename,
        size_kb: 1240,
        published_date_bs: "2083-09-06",
        is_published: true,
      },
      ...prev,
    ]);
    setDrawerOpen(false);
    setDocForm({ doc_type: "annual", fiscal_year: "2082/83", title_ne: "", title_en: "", filename: "report-2082-83.pdf" });
    notify(t("Transparency report published.", "पारदर्शिता प्रतिवेदन प्रकाशित गरियो।"));
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Transparency & Donations", "पारदर्शिता र दान विवरण")}
        subtitle={t(
          "Publish audited financial statements, annual progress reports, and fiscal-year donation summaries.",
          "वार्षिक प्रगति प्रतिवेदन, लेखापरीक्षण विवरण र आर्थिक वर्ष अनुसारको दान सारांश प्रकाशन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("Upload Report PDF", "प्रतिवेदन अपलोड")}</span>
          </button>
        }
      />

      <div className="inline-flex rounded-xl border border-border bg-surface-muted p-1">
        <button
          type="button"
          onClick={() => setTab("reports")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            tab === "reports" ? "bg-surface text-crimson shadow-xs" : "text-ink-muted hover:text-ink"
          }`}
        >
          {t(`Annual & Financial Reports (${docs.length})`, `वार्षिक तथा वित्तीय प्रतिवेदन (${docs.length})`)}
        </button>
        <button
          type="button"
          onClick={() => setTab("donations")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            tab === "donations" ? "bg-surface text-crimson shadow-xs" : "text-ink-muted hover:text-ink"
          }`}
        >
          {t(`Donation Summaries (${donations.length})`, `दान सारांश (${donations.length})`)}
        </button>
      </div>

      {tab === "reports" ? (
        <AdminCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  <th className="px-5 py-3.5">{t("Fiscal Year", "आ.व.")}</th>
                  <th className="px-4 py-3.5">{t("Report Title", "प्रतिवेदन शीर्षक")}</th>
                  <th className="px-4 py-3.5">{t("Type", "प्रकार")}</th>
                  <th className="px-4 py-3.5">{t("PDF File", "PDF फाइल")}</th>
                  <th className="px-5 py-3.5 text-right">{t("Actions", "कार्य")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-sm">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-bg/60">
                    <td className="px-5 py-3.5 font-bold text-crimson whitespace-nowrap">{doc.fiscal_year}</td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-ink">{doc.title_ne}</p>
                      <p className="text-xs text-ink-muted">{doc.title_en}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge tone={doc.doc_type === "annual" ? "saffron" : "emerald"}>
                        {doc.doc_type === "annual" ? t("Annual", "वार्षिक") : t("Financial", "वित्तीय")}
                      </StatusBadge>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-muted whitespace-nowrap">
                      📄 {doc.filename} ({(doc.size_kb / 1024).toFixed(1)} MB)
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setDocs((prev) => prev.filter((x) => x.id !== doc.id));
                          notify(t("Report deleted.", "प्रतिवेदन हटाइयो।"), "warning");
                        }}
                        className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {donations.map((don) => (
            <AdminCard key={don.id} className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <StatusBadge tone="saffron">FY {don.fiscal_year}</StatusBadge>
                <button
                  type="button"
                  onClick={() => {
                    setDonations((prev) => prev.filter((x) => x.id !== don.id));
                    notify(t("Donation summary removed.", "दान सारांश हटाइयो।"), "warning");
                  }}
                  className="rounded-lg p-1 text-ink-muted hover:text-red-700"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-ink">{don.title_ne}</h3>
                <p className="text-xs text-ink-muted">{don.title_en}</p>
              </div>
              <div className="rounded-lg bg-bg border border-border px-4 py-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase text-ink-muted">
                  {t("Total Donations", "कुल दान संकलन")}
                </span>
                <span className="font-serif text-xl font-bold text-crimson">
                  NPR {Number(don.total_amount).toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-xs text-ink-muted">📄 {don.filename}</p>
            </AdminCard>
          ))}
        </div>
      )}

      <SlideOver
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={t("Upload Transparency Report", "पारदर्शिता प्रतिवेदन अपलोड")}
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
              onClick={saveDoc}
              className="rounded-lg bg-crimson px-5 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              {t("Publish Report", "प्रकाशन गर्नुहोस्")}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Report Type</label>
              <select
                value={docForm.doc_type}
                onChange={(e) => setDocForm((f) => ({ ...f, doc_type: e.target.value as "annual" | "financial" }))}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink"
              >
                <option value="annual">Annual report</option>
                <option value="financial">Financial report</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
                Fiscal Year (BS)
              </label>
              <input
                type="text"
                value={docForm.fiscal_year}
                onChange={(e) => setDocForm((f) => ({ ...f, fiscal_year: e.target.value }))}
                placeholder="2082/83"
                className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Title (Nepali)</label>
            <input
              type="text"
              value={docForm.title_ne}
              onChange={(e) => setDocForm((f) => ({ ...f, title_ne: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">Title (English)</label>
            <input
              type="text"
              value={docForm.title_en}
              onChange={(e) => setDocForm((f) => ({ ...f, title_en: e.target.value }))}
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>

          <div className="rounded-xl border-2 border-dashed border-border bg-bg/60 p-6 text-center">
            <UploadIcon className="mx-auto h-7 w-7 text-crimson" />
            <p className="mt-2 text-xs font-semibold text-ink">Select PDF Document</p>
            <p className="text-[11px] text-ink-muted mt-0.5">Validated PDF file • Max 15 MB</p>
          </div>
        </div>
      </SlideOver>
    </div>
  );
}
