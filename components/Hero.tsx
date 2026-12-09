const icon = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const round = "grid h-11 w-11 place-items-center rounded-full border border-line hover:border-accent";

export default function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center pb-16 pt-28">
      <div className="grid w-full items-center gap-14 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-semibold tracking-widest text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            OPEN TO WORK
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Full-Stack Developer | Web &amp; Mobile Application
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] md:text-7xl">
            Hello, I&apos;m
            <br />
            <span className="text-accent">Bile Mohammed</span>
          </h1>
          <div className="mt-6 flex h-1.5 w-32 overflow-hidden rounded-full">
            <span className="flex-1 bg-[#1f9d55]" />
            <span className="flex-1 bg-[#f2c230]" />
            <span className="flex-1 bg-[#d8423b]" />
          </div>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Computer science graduate from Unity University in Addis Ababa. I build full-stack web
            applications with React, Node.js, MongoDB, PHP, and MySQL, from the database to the screen.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/Bile-Mohammed-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink hover:opacity-90"
            >
              <svg {...icon}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download CV
            </a>
            <a href="https://github.com/bile1995" target="_blank" rel="noreferrer" aria-label="GitHub" className={round}>
              <svg {...icon}>
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a href="mailto:Bilemohammedabde@gmail.com" aria-label="Email" className={round}>
              <svg {...icon}>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[300px]">
          <div className="absolute -inset-6 animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-accent/40" />
          <img
            src="/bile.jpg"
            alt="Portrait of Bile Mohammed"
            className="relative aspect-[4/5] w-full border-2 border-accent object-cover"
            style={{ borderRadius: "58% 42% 55% 45% / 45% 55% 45% 55%" }}
          />
        </div>
      </div>
    </section>
  );
}