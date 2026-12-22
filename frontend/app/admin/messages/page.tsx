"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { TrashIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";
import { INITIAL_MESSAGES, type AdminContactMessage } from "@/lib/admin-mock-data";

export default function AdminMessagesPage() {
  const { t, notify, setUnreadCount } = useAdmin();
  const [messages, setMessages] = useState<AdminContactMessage[]>(INITIAL_MESSAGES);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [selectedId, setSelectedId] = useState<number>(INITIAL_MESSAGES[0]?.id ?? 0);

  const visible = messages.filter((m) => {
    if (filter === "unread") return !m.is_read;
    if (filter === "read") return m.is_read;
    return true;
  });

  const selected = messages.find((m) => m.id === selectedId) || visible[0] || null;

  function syncUnread(next: AdminContactMessage[]) {
    setUnreadCount(next.filter((m) => !m.is_read).length);
  }

  function selectMessage(msg: AdminContactMessage) {
    setSelectedId(msg.id);
    if (!msg.is_read) {
      const next = messages.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m));
      setMessages(next);
      syncUnread(next);
    }
  }

  function toggleRead(id: number) {
    const next = messages.map((m) => (m.id === id ? { ...m, is_read: !m.is_read } : m));
    setMessages(next);
    syncUnread(next);
    notify(t("Message status updated.", "सन्देश स्थिति अद्यावधिक गरियो।"), "info");
  }

  function updateStaffNote(id: number, staff_note: string) {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, staff_note } : m)));
  }

  function deleteMessage(id: number) {
    const next = messages.filter((m) => m.id !== id);
    setMessages(next);
    syncUnread(next);
    notify(t("Message deleted.", "सन्देश हटाइयो।"), "warning");
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Contact Messages", "सम्पर्क सन्देशहरू")}
        subtitle={t(
          "Review public inquiries from the website contact form and keep internal staff notes.",
          "वेबसाइट सम्पर्क फारमबाट आएका सन्देशहरू हेर्नुहोस् र आन्तरिक टिपोट राख्नुहोस्।",
        )}
      />

      <div className="flex gap-2">
        {(
          [
            { id: "all", en: `All (${messages.length})`, ne: `सबै (${messages.length})` },
            {
              id: "unread",
              en: `Unread (${messages.filter((m) => !m.is_read).length})`,
              ne: `नपढिएको (${messages.filter((m) => !m.is_read).length})`,
            },
            {
              id: "read",
              en: `Read (${messages.filter((m) => m.is_read).length})`,
              ne: `पढिएको (${messages.filter((m) => m.is_read).length})`,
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

      {/* Split-pane inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <AdminCard className="lg:col-span-5 overflow-hidden divide-y divide-border/70">
          {visible.map((msg) => {
            const active = selected?.id === msg.id;
            return (
              <button
                key={msg.id}
                type="button"
                onClick={() => selectMessage(msg)}
                className={`w-full text-left px-4 py-3.5 transition-colors ${
                  active ? "bg-crimson-soft/70 border-l-4 border-l-crimson" : "hover:bg-bg/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink truncate">
                    {!msg.is_read && <span className="h-2 w-2 rounded-full bg-crimson shrink-0" />}
                    <span className="truncate">{msg.name}</span>
                  </span>
                  <span className="text-[11px] text-ink-muted shrink-0">{msg.created_at.split(" ")[0]}</span>
                </div>
                <p className="text-xs font-medium text-crimson mt-0.5 truncate">{msg.subject}</p>
                <p className="text-xs text-ink-muted mt-1 line-clamp-2">{msg.message}</p>
              </button>
            );
          })}
          {visible.length === 0 && (
            <p className="p-8 text-center text-sm text-ink-muted">{t("No messages in this view.", "कुनै सन्देश छैन।")}</p>
          )}
        </AdminCard>

        <AdminCard className="lg:col-span-7 p-6">
          {selected ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-border">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-xl font-bold text-ink">{selected.subject}</h2>
                    <StatusBadge tone={selected.is_read ? "neutral" : "amber"}>
                      {selected.is_read ? t("Read", "पढिएको") : t("Unread", "नपढिएको")}
                    </StatusBadge>
                  </div>
                  <p className="text-sm font-medium text-ink mt-1">{selected.name}</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {selected.email || "No email"} • {selected.phone || "No phone"} • {selected.created_at}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(selected.id)}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-muted"
                  >
                    {selected.is_read ? t("Mark Unread", "नपढिएको बनाउनुहोस्") : t("Mark Read", "पढिएको बनाउनुहोस्")}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMessage(selected.id)}
                    className="rounded-lg border border-border p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-bg/70 border border-border p-4 text-sm text-ink leading-relaxed whitespace-pre-line">
                {selected.message}
              </div>

              <div className="space-y-2 pt-2 border-t border-border">
                <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  {t("Internal Staff Note", "आन्तरिक कर्मचारी टिपोट")}
                </label>
                <textarea
                  rows={3}
                  value={selected.staff_note}
                  onChange={(e) => updateStaffNote(selected.id, e.target.value)}
                  placeholder={t("Add follow-up status or committee assignment…", "फलोअप विवरण यहाँ लेख्नुहोस्…")}
                  className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink focus:border-crimson focus:bg-surface"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => notify(t("Internal staff note saved.", "टिपोट सुरक्षित गरियो।"))}
                    className="rounded-lg bg-crimson px-4 py-2 text-xs font-semibold text-white hover:bg-crimson-dark"
                  >
                    {t("Save Note", "टिपोट सुरक्षित")}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-ink-muted">
              {t("Select a message to read.", "पढ्नको लागि सन्देश छान्नुहोस्।")}
            </p>
          )}
        </AdminCard>
      </div>
    </div>
  );
}
