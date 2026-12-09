export default function SectionHeading({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-10">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{label}</p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold md:text-5xl">{title}</h2>
      {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
    </div>
  );
}