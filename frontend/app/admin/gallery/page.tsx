"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/AdminContext";
import { GalleryIcon, PlusIcon, TrashIcon, UploadIcon } from "@/components/admin/AdminIcons";
import { AdminCard, AdminPageHeader, SlideOver, StatusBadge } from "@/components/admin/AdminUI";
import { INITIAL_ALBUMS, type AdminAlbum } from "@/lib/admin-mock-data";

export default function AdminGalleryPage() {
  const { t, notify } = useAdmin();
  const [albums, setAlbums] = useState<AdminAlbum[]>(INITIAL_ALBUMS);
  const [activeAlbumId, setActiveAlbumId] = useState<number | null>(null);
  const [newTitleNe, setNewTitleNe] = useState("");
  const [newTitleEn, setNewTitleEn] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  const activeAlbum = albums.find((a) => a.id === activeAlbumId) || null;

  function createAlbum() {
    if (!newTitleNe.trim() && !newTitleEn.trim()) {
      notify(t("Enter album title.", "एल्बमको नाम लेख्नुहोस्।"), "warning");
      return;
    }
    const created: AdminAlbum = {
      id: Date.now(),
      slug: `album-${Date.now()}`,
      title_ne: newTitleNe || newTitleEn,
      title_en: newTitleEn || newTitleNe,
      description_ne: "",
      description_en: "",
      date: "2026-12-21",
      date_bs: "2083-09-06",
      is_published: true,
      photos: [],
    };
    setAlbums((prev) => [created, ...prev]);
    setNewTitleNe("");
    setNewTitleEn("");
    setCreateOpen(false);
    setActiveAlbumId(created.id);
    notify(t("Album created. You can now add photos.", "नयाँ एल्बम सिर्जना गरियो।"));
  }

  function addSamplePhoto(albumId: number) {
    setAlbums((prev) =>
      prev.map((a) =>
        a.id === albumId
          ? {
              ...a,
              photos: [
                ...a.photos,
                {
                  id: Date.now(),
                  caption_ne: `नयाँ तस्बिर #${a.photos.length + 1}`,
                  caption_en: `Uploaded photo #${a.photos.length + 1}`,
                  color: "from-crimson to-amber-700",
                },
              ],
            }
          : a,
      ),
    );
    notify(t("Photo added to album.", "तस्बिर एल्बममा थपियो।"));
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("Photo Gallery", "फोटो ग्यालरी")}
        subtitle={t(
          "Organise festival albums, link them to events, and manage bilingual photo captions.",
          "महोत्सव तथा कार्यक्रमका फोटो एल्बम र क्याप्सन व्यवस्थापन गर्नुहोस्।",
        )}
        action={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-dark shadow-xs"
          >
            <PlusIcon className="h-4 w-4" />
            <span>{t("New Album", "नयाँ एल्बम")}</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {albums.map((album) => (
          <AdminCard key={album.id} className="overflow-hidden flex flex-col">
            {/* Visual cover preview */}
            <div className="relative h-40 bg-gradient-to-br from-[#541010] via-crimson to-amber-700 p-4 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <StatusBadge tone={album.is_published ? "emerald" : "amber"}>
                  {album.is_published ? t("Published", "प्रकाशित") : t("Draft", "मस्यौदा")}
                </StatusBadge>
                <span className="rounded-full bg-black/35 px-2.5 py-0.5 text-xs font-semibold">
                  {album.photos.length} {t("photos", "तस्बिर")}
                </span>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-amber-200">BS {album.date_bs}</p>
                <h3 className="font-serif text-lg font-bold leading-snug">{album.title_ne}</h3>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-ink">{album.title_en}</p>
                <p className="text-xs text-ink-muted mt-1 line-clamp-2">
                  {t(album.description_en, album.description_ne) || t("No description added.", "विवरण छैन।")}
                </p>
                {album.event_title && (
                  <p className="mt-2 text-[11px] font-medium text-saffron">
                    🔗 {t("Linked event:", "सम्बद्ध कार्यक्रम:")} {album.event_title}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/70">
                <button
                  type="button"
                  onClick={() => setActiveAlbumId(album.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson hover:underline"
                >
                  <GalleryIcon className="h-4 w-4" />
                  <span>{t("Manage Photos", "तस्बिर व्यवस्थापन")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAlbums((prev) => prev.filter((a) => a.id !== album.id));
                    notify(t("Album deleted.", "एल्बम हटाइयो।"), "warning");
                  }}
                  className="rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      {/* Create album modal/drawer */}
      <SlideOver
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={t("Create Photo Album", "नयाँ फोटो एल्बम")}
        footer={
          <>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink"
            >
              {t("Cancel", "रद्द")}
            </button>
            <button
              type="button"
              onClick={createAlbum}
              className="rounded-lg bg-crimson px-5 py-2 text-sm font-semibold text-white hover:bg-crimson-dark"
            >
              {t("Create Album", "सिर्जना गर्नुहोस्")}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              Album Title (Nepali)
            </label>
            <input
              type="text"
              value={newTitleNe}
              onChange={(e) => setNewTitleNe(e.target.value)}
              placeholder="उदा. महाशिवरात्रि २०८३"
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-ink-muted mb-1.5">
              Album Title (English)
            </label>
            <input
              type="text"
              value={newTitleEn}
              onChange={(e) => setNewTitleEn(e.target.value)}
              placeholder="e.g. Maha Shivaratri 2083"
              className="w-full rounded-lg border border-border bg-bg/60 px-3.5 py-2 text-sm text-ink"
            />
          </div>
        </div>
      </SlideOver>

      {/* Manage photos drawer */}
      <SlideOver
        open={Boolean(activeAlbum)}
        onClose={() => setActiveAlbumId(null)}
        title={activeAlbum ? t(activeAlbum.title_en, activeAlbum.title_ne) : ""}
        subtitle={activeAlbum ? `${activeAlbum.photos.length} photos • BS ${activeAlbum.date_bs}` : ""}
      >
        {activeAlbum && (
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => addSamplePhoto(activeAlbum.id)}
              className="w-full rounded-xl border-2 border-dashed border-crimson/35 bg-crimson-soft/40 p-5 text-center hover:bg-crimson-soft/70 transition-colors"
            >
              <UploadIcon className="mx-auto h-7 w-7 text-crimson" />
              <p className="mt-2 text-sm font-semibold text-crimson">
                {t("Click to Upload Photos (Demo adds a tile)", "तस्बिर अपलोड गर्न क्लिक गर्नुहोस्")}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">JPG, PNG, WebP • Auto-optimised for gallery lightbox</p>
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activeAlbum.photos.map((photo) => (
                <div key={photo.id} className="rounded-xl border border-border bg-bg/50 overflow-hidden">
                  <div className={`h-28 bg-gradient-to-br ${photo.color} flex items-end p-3`}>
                    <span className="rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white">
                      #{photo.id}
                    </span>
                  </div>
                  <div className="p-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink truncate">{photo.caption_ne}</p>
                      <p className="text-[11px] text-ink-muted truncate">{photo.caption_en}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setAlbums((prev) =>
                          prev.map((a) =>
                            a.id === activeAlbum.id
                              ? { ...a, photos: a.photos.filter((p) => p.id !== photo.id) }
                              : a,
                          ),
                        );
                        notify(t("Photo removed.", "तस्बिर हटाइयो।"), "warning");
                      }}
                      className="text-ink-muted hover:text-red-700 p-1"
                    >
                      <TrashIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
}
