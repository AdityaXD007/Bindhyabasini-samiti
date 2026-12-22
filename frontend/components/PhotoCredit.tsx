import type { PhotoCredit } from "@/lib/media";

/** CC BY-SA attribution: author, licence and source, linked. */
export function PhotoCreditLine({
  credit,
  label,
  className = "",
}: {
  credit: PhotoCredit | null;
  label: string;
  className?: string;
}) {
  if (!credit) return null;
  return (
    <p className={`text-xs leading-snug ${className}`}>
      {label}:{" "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {credit.author}
      </a>{" "}
      /{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
        {credit.license}
      </a>
      , Wikimedia Commons
    </p>
  );
}
