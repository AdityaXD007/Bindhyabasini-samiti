import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { getSiteSettings } from "@/lib/api";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, pickText, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: dict.contact.title,
    description: dict.contact.subtitle,
    settings,
  });
}

function isSafeEmbedUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ne";
  const dict = getDictionary(locale);
  const settings = await getSiteSettings();

  const address = pickText(settings, "address", locale) || dict.addressFallback;
  const officeHours = pickText(settings, "office_hours", locale);
  const hasMap = Boolean(settings.map_embed_url && isSafeEmbedUrl(settings.map_embed_url));

  return (
    <div>
      <PageHeader title={dict.contact.title} subtitle={dict.contact.subtitle} />

      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-10 lg:grid-cols-5">
        {/* Left: Office details + Map */}
        <div className="lg:col-span-2 space-y-6">
          <section
            aria-labelledby="details-heading"
            className="rounded-lg border border-border bg-surface p-6 space-y-4"
          >
            <h2 id="details-heading" className="font-serif text-2xl font-bold text-crimson">
              {dict.contact.detailsHeading}
            </h2>
            <dl className="space-y-3 text-base">
              <div>
                <dt className="text-sm font-semibold text-ink-muted">{dict.contact.addressLabel}</dt>
                <dd className="font-medium text-ink">{address}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-muted">{dict.contact.phoneLabel}</dt>
                <dd className="text-ink">
                  {settings.phone ? (
                    <a href={`tel:${settings.phone}`} className="text-crimson hover:underline">
                      {settings.phone}
                    </a>
                  ) : (
                    <span className="text-ink-muted">{dict.contact.toBeAdded}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-muted">{dict.contact.emailLabel}</dt>
                <dd className="text-ink">
                  {settings.email ? (
                    <a href={`mailto:${settings.email}`} className="text-crimson hover:underline">
                      {settings.email}
                    </a>
                  ) : (
                    <span className="text-ink-muted">{dict.contact.toBeAdded}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-ink-muted">{dict.contact.officeHoursLabel}</dt>
                <dd className="text-ink">
                  {officeHours || <span className="text-ink-muted">{dict.contact.toBeAdded}</span>}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="map-heading"
            className="rounded-lg border border-border bg-surface p-6 space-y-3"
          >
            <h2 id="map-heading" className="font-serif text-xl font-bold text-crimson">
              {dict.contact.mapHeading}
            </h2>
            {hasMap ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border">
                <iframe
                  src={settings.map_embed_url}
                  title={dict.contact.mapHeading}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="rounded-md border border-dashed border-border bg-surface-muted p-6 text-center text-base text-ink-muted">
                <p className="font-semibold text-ink mb-1">{address}</p>
                <p className="text-sm">{dict.contact.mapPlaceholder}</p>
              </div>
            )}
          </section>
        </div>

        {/* Right: Contact form */}
        <section
          aria-labelledby="form-heading"
          className="lg:col-span-3 rounded-lg border border-border bg-surface p-6 sm:p-8"
        >
          <h2 id="form-heading" className="font-serif text-2xl font-bold text-crimson mb-5">
            {dict.contact.formHeading}
          </h2>
          <ContactForm dict={dict} />
        </section>
      </div>
    </div>
  );
}
