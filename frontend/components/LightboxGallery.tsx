"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { pickText, type Locale } from "@/lib/i18n";
import type { Photo } from "@/lib/types";

interface LightboxGalleryProps {
  photos: Photo[];
  locale: Locale;
  dict: Dictionary;
}

export function LightboxGallery({ photos, locale, dict }: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, photos.length]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => {
          const caption = pickText(photo, "caption", locale);
          return (
            <figure key={photo.id} className="rounded-lg border border-border bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="block w-full text-left focus-visible:outline-offset-[-3px]"
              >
                <div className="relative aspect-[4/3] bg-surface-muted">
                  <Image
                    src={photo.image}
                    alt={caption || `Photo ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                {caption && (
                  <figcaption className="px-4 py-3 text-base text-ink">{caption}</figcaption>
                )}
              </button>
            </figure>
          );
        })}
      </div>

      {current && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickText(current, "caption", locale) || dict.gallery.title}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl flex items-center justify-between text-white mb-3">
            <span className="text-base">
              {activeIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="rounded-md border border-white/40 bg-black/50 px-4 py-2 text-base text-white hover:bg-white hover:text-ink min-h-[44px]"
            >
              {dict.gallery.closeLightbox} (Esc)
            </button>
          </div>

          <div className="relative w-full max-w-4xl h-[68vh] bg-black">
            <Image
              src={current.image}
              alt={pickText(current, "caption", locale) || `Photo ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {pickText(current, "caption", locale) && (
            <p className="mt-3 text-base text-white/95 text-center max-w-3xl">
              {pickText(current, "caption", locale)}
            </p>
          )}

          {photos.length > 1 && (
            <div className="mt-4 flex gap-4">
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}
                className="rounded-md border border-white/40 bg-black/50 px-5 py-2.5 text-base text-white hover:bg-white hover:text-ink min-h-[44px]"
              >
                ← {dict.gallery.previousPhoto}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                className="rounded-md border border-white/40 bg-black/50 px-5 py-2.5 text-base text-white hover:bg-white hover:text-ink min-h-[44px]"
              >
                {dict.gallery.nextPhoto} →
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
