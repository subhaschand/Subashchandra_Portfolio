import { Trophy, Flame, Award, LucideIcon } from "lucide-react";
import { achievements } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Trophy, Flame, Award };

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="05 · Achievements"
        title="Competitions & problem solving"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = ICONS[item.icon] ?? Trophy;
          return (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="card-hover glass-panel relative h-full overflow-hidden p-6">
                {item.kind === "placeholder" && (
                  <span
                    className="absolute right-3 top-3 rounded-full bg-accent-amber/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-accent-amber"
                    title="Update this card with your real stats in src/lib/data.ts"
                  >
                    Update stats
                  </span>
                )}

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                  <Icon size={20} />
                </div>

                <h3 className="font-medium text-white">{item.title}</h3>
                <p className="font-mono text-xs text-ink-faint">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.detail}</p>

                {item.kind === "placeholder" && item.stats && (
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-base-border pt-4">
                    {item.stats.map((s) => (
                      <div key={s.label}>
                        <p className="font-display text-xl text-white">{s.value}</p>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-ink-faint">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
