"use client";
import { useEffect, useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Resume", "#resume"],
  ["Contact", "#contact"],
];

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

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch (e) {}
  }

  const btn = "grid h-11 w-11 place-items-center rounded-full border border-line hover:border-accent";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur">
      <div className="absolute left-0 top-0 h-[3px] bg-accent" style={{ width: progress + "%" }} />
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#home" className="font-[family-name:var(--font-display)] text-2xl font-bold">
          Bile<span className="text-accent">.</span>
        </a>
        <nav className="hidden gap-7 text-sm font-medium md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-muted hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <button onClick={toggleTheme} aria-label="Toggle dark and light mode" className={btn}>
            {dark ? (
              <svg {...icon}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg {...icon}>
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className={btn + " md:hidden"}>
            <svg {...icon}>
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-bg/95 px-6 py-4 md:hidden">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}