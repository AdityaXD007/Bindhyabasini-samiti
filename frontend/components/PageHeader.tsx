import { NepaliBorderStrip } from "./NepaliOrnament";

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-crimson-soft border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-crimson">{title}</h1>
        {subtitle && <p className="mt-2 text-lg text-ink-muted max-w-3xl">{subtitle}</p>}
      </div>
      <NepaliBorderStrip />
    </div>
  );
}
