"use client";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const skills: Record<string, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  Backend: ["Node.js", "Express", "PHP", "REST APIs", "JWT authentication", "Python", "Flask", "Django", "Java"],
  Databases: ["MongoDB", "MySQL", "SQL", "Supabase"],
  Tools: ["Git", "GitHub", "Vercel", "Render", "XAMPP", "Linux", "AWS", "Terraform", "Android Studio"],
};

const tabs = ["All", ...Object.keys(skills)];

export default function Resume() {
  const [tab, setTab] = useState("All");
  const shown = tab === "All" ? Object.values(skills).flat() : skills[tab];
  const label = "text-sm font-semibold uppercase tracking-[0.2em]";

  return (
    <section id="resume" className="scroll-mt-20 py-20">
      <SectionHeading
        label="Resume"
        title="Experience and skills"
        text="A quick overview of my background and the tools I work with."
      />

      <h3 className={label}>Experience</h3>
      <div className="mt-5 border-l border-line pl-6">
        <div className="relative rounded-2xl border border-accent/40 bg-card/70 p-6">
          <span className="absolute -left-[33px] top-8 h-3 w-3 rounded-full bg-accent" />
          <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold">
            Remote Translator and Interpreter
          </h4>
          <p className="text-accent">Hospitals, embassies, and immigration offices</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
            <li>Provided accurate translation and interpretation during medical and official appointments.</li>
            <li>Kept communication clear across multiple languages and cultural contexts.</li>
          </ul>
        </div>
      </div>

      <h3 className={label + " mt-12"}>Education</h3>
      <div className="mt-5 rounded-2xl border border-line bg-card/70 p-6">
        <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold">
          Bachelor of Science in Computer Science
        </h4>
        <p className="text-accent">Unity University, completed February 2026</p>
        <p className="mt-3 text-muted">
          Coursework: Compiler Design, Operating Systems, Mobile Application Development, Artificial
          Intelligence, Human-Computer Interaction, Entrepreneurship.
        </p>
      </div>

      <h3 className={label + " mt-12"}>Certifications in progress</h3>
      <div className="mt-5 flex flex-wrap gap-3">
        {["AWS Cloud Practitioner Essentials", "Python Developer Certification"].map((c) => (
          <span key={c} className="rounded-full border border-line px-4 py-2 text-sm">
            {c}
          </span>
        ))}
      </div>

      <h3 className={label + " mt-12"}>Skills</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "rounded-full border px-5 py-2 text-sm font-medium " +
              (tab === t ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-accent")
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {shown.map((s) => (
          <span key={s} className="rounded-xl border border-line bg-card/70 px-4 py-3 text-sm font-medium">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}