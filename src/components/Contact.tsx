"use client";

import { FormEvent, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Code2, Send } from "lucide-react";
import { personal } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const contactCards = [
  { icon: Mail, label: "Email", value: personal.email, href: personal.socials.email },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: MapPin, label: "Location", value: personal.location, href: undefined },
];

const socialCards = [
  { icon: Github, label: "GitHub", href: personal.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: personal.socials.linkedin },
  { icon: Code2, label: "LeetCode", href: personal.socials.leetcode },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  // NOTE: This form opens the visitor's email client with a pre-filled message
  // (no backend required). To collect messages server-side instead, wire this
  // up to a form service (e.g. Formspree, Resend) and POST `form` there.
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="09 · Contact"
        title="Let's build something together"
        description="Open to internships, campus placements, and full-time backend or full-stack roles. Reach out — I usually reply within a day."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {contactCards.map((card) => {
            const Icon = card.icon;
            const content = (
              <div className="card-hover glass-panel flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">
                    {card.label}
                  </p>
                  <p className="text-sm text-white">{card.value}</p>
                </div>
              </div>
            );
            return card.href ? (
              <a key={card.label} href={card.href}>
                {content}
              </a>
            ) : (
              <div key={card.label}>{content}</div>
            );
          })}

          <div className="flex gap-3 pt-2">
            {socialCards.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="card-hover glass-panel flex h-12 w-12 items-center justify-center text-ink-muted hover:text-accent-blue"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <ScrollReveal delay={0.1}>
          <form onSubmit={handleSubmit} className="glass-panel space-y-5 p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-ink-faint">
                Your name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Recruiter"
                className="w-full rounded-lg border border-base-border bg-base-surface2/60 px-4 py-2.5 text-sm text-white placeholder:text-ink-faint focus:border-accent-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-ink-faint">
                Your email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="w-full rounded-lg border border-base-border bg-base-surface2/60 px-4 py-2.5 text-sm text-white placeholder:text-ink-faint focus:border-accent-blue focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-ink-faint">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Let's talk about the role..."
                className="w-full resize-none rounded-lg border border-base-border bg-base-surface2/60 px-4 py-2.5 text-sm text-white placeholder:text-ink-faint focus:border-accent-blue focus:outline-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              <Send size={16} /> Send message
            </button>
            {sent && (
              <p className="text-center font-mono text-xs text-accent-green">
                Opening your email client…
              </p>
            )}
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
