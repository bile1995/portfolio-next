import SectionHeading from "./SectionHeading";

type Project = {
  title: string;
  desc: string;
  tech: string[];
  image?: string;
  live?: string;
  code?: string;
  note?: string;
};

const projects: Project[] = [
  {
    title: "E-commerce store",
    desc: "A full online store with user accounts, product browsing, cart, checkout with delivery options and cash on delivery, and order history. Prices are in birr. The frontend runs on Vercel, the API on Render, and the data in MongoDB Atlas.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/projects/ecommerce.jpg",
    live: "https://ecommerce-store-bile.vercel.app",
    code: "https://github.com/bile1995/Ecommerce-store",
    note: "Runs on a free server, so the first load can take about a minute.",
  },
  {
    title: "Hospital queue management system",
    desc: "Replaces shouting and paper lists in hospital waiting rooms. Reception issues numbered tickets, staff call the next patient, a waiting-room screen shows who is next, and patients check their place in line from their phone. Includes an admin dashboard with wait times and busy hours.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    image: "/projects/display.jpeg",
    live: "https://client-queue-bond.vercel.app",
    code: "https://github.com/bile1995/queue-system",
    note: "Demo with sample data. The first load can take about a minute.",
  },
  {
    title: "Smart waste sorting and collection system",
    desc: "My senior project. Role-based dashboards for administrators, collectors, and residents, with real-time monitoring, notifications for full bins, and collection logging.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML", "CSS"],
    image: "/projects/smartwaste.jpg",
    code: "https://github.com/bile1995/final-project",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <SectionHeading
        label="Work"
        title="Selected projects"
        text="Real projects, with live links and source code where available."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card/70">
            {p.image ? (
              <img
                src={p.image}
                alt={p.title + " screenshot"}
                className="aspect-[16/9] w-full object-cover object-top"
              />
            ) : (
              <div className="grid aspect-[16/9] w-full place-items-center bg-accent/10">
                <span className="font-[family-name:var(--font-display)] text-5xl font-bold text-accent/60">
                  {p.title.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted">{p.desc}</p>
              {p.note && <p className="mt-2 text-sm text-muted/80">{p.note}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-accent/40 px-3 py-1 text-xs font-medium text-accent">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-5 pt-6 text-sm font-semibold">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
                    Live site
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent">
                    Source code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}