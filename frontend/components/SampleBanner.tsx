export function SampleBanner({ text }: { text: string }) {
  return (
    <div
      role="status"
      className="bg-saffron-light border-b-2 border-saffron-border text-ink px-4 py-2.5 text-center text-sm sm:text-base font-medium"
    >
      <div className="max-w-6xl mx-auto">{text}</div>
    </div>
  );
}
