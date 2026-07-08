import { ShieldCheck, BarChart3, LucideIcon } from "lucide-react";
import { certifications } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { ShieldCheck, BarChart3 };

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell py-24 sm:py-32">
      <SectionHeading eyebrow="06 · Certifications" title="Job simulations & certifications" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {certifications.map((cert, i) => {
          const Icon = ICONS[cert.icon] ?? ShieldCheck;
          return (
            <ScrollReveal key={cert.name} delay={i * 0.1}>
              <div className="card-hover glass-panel flex h-full items-start gap-4 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-amber/10 text-accent-amber">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-white">{cert.name}</h3>
                  <p className="font-mono text-xs text-accent-blue">{cert.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cert.detail}</p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
