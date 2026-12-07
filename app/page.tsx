import { Bricolage_Grotesque, Public_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });

const projects = [
  {
    title: "E-commerce store",
    desc: "A full online store with accounts, product browsing, cart, checkout with delivery options and cash on delivery, and order history. Prices are in birr.",
    tech: "React, Tailwind CSS, Node.js, Express, MongoDB, JWT",
    live: "https://ecommerce-store-bile.vercel.app",
    code: "https://github.com/bile1995/Ecommerce-store",
    note: "Runs on a free server, so the first load can take about a minute.",
  },
  {
    title: "Smart waste sorting and collection system",
    desc: "My senior project. Residents log waste, admins manage bins and assign pickups, and collectors complete them. It estimates bin fill levels, sends notifications, and exports reports.",
    tech: "PHP, MySQL, JavaScript, HTML, CSS",
    code: "https://github.com/bile1995/final-project",
  },
  {
    title: "Viator website replica",
    desc: "A five-page front-end replica of the Viator trip guide site, built to practice reproducing real layouts.",
    tech: "HTML, CSS, JavaScript",
  },
];

const skills = [
  "React", "Next.js", "JavaScript", "Node.js", "Express", "MongoDB",
  "PHP", "MySQL", "Supabase", "Tailwind CSS", "HTML and CSS", "Git and GitHub",
];

export default function Home() {
  return (
    <div
      className={[display.variable, body.variable, "min-h-screen bg-[#F3F6F4] text-[#14231C] dark:bg-[#10201A] dark:text-[#E8F0EB] font-[family-name:var(--font-body)]"].join(" ")}
    >
      <main className="mx-auto max-w-5xl px-6 py-14 md:py-24">
        {/* Hero */}
        <section className="grid items-center gap-10 md:grid-cols-[1fr_300px]">
          <div className="md:order-1">
            <h1 className="font-[family-name:var(--font-display)] text-6xl font-bold leading-none tracking-tight md:text-8xl">
              Bile
            </h1>
            <div className="mt-5 flex h-1.5 w-40 overflow-hidden rounded-full">
              <span className="flex-1 bg-[#1F9D55]" />
              <span className="flex-1 bg-[#F2C230]" />
              <span className="flex-1 bg-[#D8423B]" />
            </div>
            <p className="mt-6 text-xl font-medium md:text-2xl">
              Full-Stack Developer | Web & Mobile Application
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed opacity-80">
              I'm a recent computer science graduate. I build websites and apps
              that work online, from the database to the screen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-[#14231C] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 dark:bg-[#E8F0EB] dark:text-[#10201A]"
              >
                See my projects
              </a>
              <a
                href="mailto:Bilemohammedabde@gmail.com"
                className="rounded-full border border-current px-6 py-3 text-sm font-semibold hover:opacity-70"
              >
                Email me
              </a>
            </div>
          </div>
          <div className="md:order-2">
            <img
              src="/bile.jpg"
              alt="Portrait of Bile"
              className="aspect-[4/5] w-full max-w-[260px] rounded-2xl object-cover md:max-w-none"
            />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-24 scroll-mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">
            Projects
          </h2>
          <div className="mt-8 border-t border-current/20">
            {projects.map((p) => (
              <article
                key={p.title}
                className="grid gap-4 border-b border-current/20 py-8 md:grid-cols-[2fr_3fr] md:gap-10"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm opacity-70">{p.tech}</p>
                </div>
                <div>
                  <p className="leading-relaxed">{p.desc}</p>
                  {p.note && <p className="mt-2 text-sm opacity-60">{p.note}</p>}
                  <div className="mt-4 flex gap-5 text-sm font-semibold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="text-[#1F7A4D] underline underline-offset-4 dark:text-[#6FCF97]">
                        Live site
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-70">
                        Source code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-24">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">
            What I work with
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {skills.map((s) => (
              <li key={s} className="rounded-full border border-current/30 px-4 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="mt-24 border-t border-current/20 pt-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">
            Let's work together
          </h2>
          <p className="mt-3 max-w-md opacity-80">
            Need a website or an app for your business? Send me a message.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 text-lg font-semibold">
            <a href="mailto:Bilemohammedabde@gmail.com" className="underline underline-offset-4 hover:opacity-70">
              Bilemohammedabde@gmail.com
            </a>
            <a href="https://github.com/bile1995" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-70">
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}