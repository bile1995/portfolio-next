"use client";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Full-stack web applications",
    text: "Complete web apps built from the database to the screen, with user accounts, dashboards, and admin areas.",
    tags: ["React", "Node.js", "Express", "MongoDB", "PHP", "MySQL"],
  },
  {
    title: "E-commerce stores",
    text: "Online stores with product pages, a cart, checkout, and order history, like the store in my projects.",
    tags: ["React", "Express", "MongoDB", "JWT"],
  },
  {
    title: "Management systems",
    text: "Custom systems for tracking and managing things, such as waste collection, libraries, or inventory, with a separate view for each type of user.",
    tags: ["PHP", "MySQL", "JavaScript", "Role-based access"],
  },
  {
    title: "Business and portfolio websites",
    text: "Fast, mobile-friendly websites for businesses and individuals, with a contact form so customers can reach you.",
    tags: ["Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Deployment and hosting help",
    text: "Putting your site online, connecting a hosted database, and keeping it running.",
    tags: ["Vercel", "Render", "MongoDB Atlas", "GitHub"],
  },
];

export default function Services() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services" className="scroll-mt-20 py-20">
      <SectionHeading
        label="Services"
        title="What I can do for you"
        text="Tap a service to see what it includes."
      />
      <div className="space-y-4">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.title} className="rounded-2xl border border-line bg-card/70">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-[family-name:var(--font-display)] text-xl font-semibold md:text-2xl">
                  {s.title}
                </span>
                <span
                  className={
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl transition-transform " +
                    (isOpen ? "rotate-45 border-accent text-accent" : "")
                  }
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-6">
                  <p className="text-muted">{s.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}