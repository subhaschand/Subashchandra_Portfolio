import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

export default function Education() {
  return (
    <section id="education" className="section-shell py-24 sm:py-32">
      <SectionHeading eyebrow="07 · Education" title="Academic background" />

      <div className="relative border-l border-base-border pl-8">
        {education.map((edu, i) => (
          <ScrollReveal key={edu.degree} delay={i * 0.1}>
            <div className="relative pb-2">
              <span className="absolute -left-[2.35rem] flex h-6 w-6 items-center justify-center rounded-full border border-accent-blue/40 bg-base-bg text-accent-blue">
                <GraduationCap size={13} />
              </span>
              <div className="glass-panel p-6">
                <p className="font-mono text-xs text-ink-faint">{edu.period}</p>
                <h3 className="mt-1 text-lg font-medium text-white">{edu.degree}</h3>
                <p className="text-accent-blue">{edu.institution}</p>
                <p className="mt-2 font-mono text-sm text-ink-muted">CGPA: {edu.cgpa}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
