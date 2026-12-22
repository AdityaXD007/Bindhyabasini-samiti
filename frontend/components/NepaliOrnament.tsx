export function NepaliBorderStrip() {
  return <div aria-hidden="true" className="nepali-border-strip w-full" />;
}

export function NepaliDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 my-2 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-saffron-border/60 to-crimson/40" />
      <svg
        width="28"
        height="14"
        viewBox="0 0 28 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-crimson shrink-0"
      >
        <path d="M14 1L20 7L14 13L8 7L14 1Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="7" r="2" fill="#d97706" />
        <circle cx="3" cy="7" r="1.5" fill="#d97706" />
        <circle cx="25" cy="7" r="1.5" fill="#d97706" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-saffron-border/60 to-crimson/40" />
    </div>
  );
}
