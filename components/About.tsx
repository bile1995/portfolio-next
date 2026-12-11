import SectionHeading from "./SectionHeading";

const facts = [
  ["Based in", "Addis Ababa, Ethiopia"],
  ["Degree", "BSc Computer Science, Unity University (February 2026)"],
  ["Languages", "Somali (fluent), Amharic (native), English (fluent)"],
  ["Focus", "Full-stack web applications"],
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <SectionHeading label="About me" title="Building things that work, end to end." />
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I am a full-stack developer based in Addis Ababa. I finished my Bachelor of Science in
            Computer Science at Unity University in February 2026, and I keep building and deploying
            real projects, from the database to the live website.
          </p>
          <p>
            Before moving into software I worked as a remote translator and interpreter for
            hospitals, embassies, and immigration offices. That work taught me to listen carefully,
            stay calm under pressure, and explain things clearly, which is exactly what working with
            clients needs.
          </p>
        </div>
        <dl className="rounded-2xl border border-line bg-card/70 p-6">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
              <dt className="text-xs font-semibold uppercase tracking-widest text-accent">{label}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}