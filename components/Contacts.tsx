"use client";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const ACCESS_KEY = "d05ca045-0f8c-49fd-bafd-ea0af99e6ab2";
const field =
  "w-full rounded-xl border border-line bg-card/70 px-4 py-3 outline-none focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New message from your portfolio",
          ...data,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <SectionHeading
        label="Contact"
        title="Let's work together"
        text="Reach out for freelance work, collaborations, or just to say hi."
      />
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <form onSubmit={onSubmit} className="space-y-5">
          <input name="name" required placeholder="Your full name" className={field} />
          <input name="email" type="email" required placeholder="you@example.com" className={field} />
          <input name="company" placeholder="Company (optional)" className={field} />
          <input name="budget" placeholder="Budget (optional)" className={field} />
          <textarea
            name="message"
            required
            rows={5}
            placeholder="Tell me about your goals, timeline, and scope."
            className={field}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-accent-ink hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && <p className="text-accent">Thank you! Your message was sent.</p>}
          {status === "error" && (
            <p className="text-[#d8423b]">
              Something went wrong. Please email me directly at Bilemohammedabde@gmail.com.
            </p>
          )}
        </form>

        <aside className="h-fit rounded-2xl border border-line bg-card/70 p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Email</p>
          <a href="mailto:Bilemohammedabde@gmail.com" className="mt-1 block break-all underline underline-offset-4">
            Bilemohammedabde@gmail.com
          </a>
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">GitHub</p>
          <a href="https://github.com/bile1995" target="_blank" rel="noreferrer" className="mt-1 block underline underline-offset-4">
            github.com/bile1995
          </a>
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">Location</p>
          <p className="mt-1">Addis Ababa, Ethiopia</p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-accent">Availability</p>
          <p className="mt-1 text-muted">Open to junior roles, freelance work, and contract projects.</p>
        </aside>
      </div>
    </section>
  );
}