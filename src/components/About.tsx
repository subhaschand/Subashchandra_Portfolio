import Image from "next/image";
import { User } from "lucide-react";
import { about, personal } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="01 · About"
        title="A little about how I work"
        description="The short version: I like backend problems, clean systems, and shipping things that hold up."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Photo card */}
        <ScrollReveal delay={0.1}>
          <div className="glass-panel group relative mx-auto aspect-square w-full max-w-sm overflow-hidden">
            {personal.photo ? (
              <Image
                src={personal.photo}
                alt={`Portrait of ${personal.name}`}
                fill
                className="object-cover"
              />
            ) : (
              // ------------------------------------------------------------------
              // PLACEHOLDER PHOTO — replace me!
              // 1. Add your professional headshot to /public/profile.jpg
              // 2. In src/lib/data.ts, set `personal.photo` to "/profile.jpg"
              // ------------------------------------------------------------------
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-base-surface2 to-base-surface p-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-accent-blue/40 text-accent-blue">
                  <User size={40} />
                </div>
                <p className="font-mono text-xs leading-relaxed text-ink-faint">
                  Add your photo at
                  <br />
                  <span className="text-accent-blue">/public/profile.jpg</span>
                  <br />
                  then set <span className="text-accent-blue">personal.photo</span> in
                  <br />
                  <span className="text-accent-blue">src/lib/data.ts</span>
                </p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          </div>
        </ScrollReveal>

        {/* Copy + highlights */}
        <div>
          <ScrollReveal delay={0.15}>
            <div className="space-y-5 text-[15px] leading-relaxed text-ink-muted">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <div
                  key={h.label}
                  className="card-hover glass-panel flex flex-col gap-1 px-4 py-3"
                >
                  <span className="text-sm font-medium text-white">{h.label}</span>
                  <span className="font-mono text-xs text-ink-faint">{h.detail}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
