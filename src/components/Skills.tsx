"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Database, Layers, Terminal, LucideIcon } from "lucide-react";
import { skillGroups } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

const ICONS: Record<string, LucideIcon> = { Code2, Layers, Database, Terminal, Brain };

export default function Skills() {
  return (
    <section id="skills" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="02 · Skills"
        title="Technical skills"
        description="Grouped the way I actually use them — languages, frameworks, data, tooling, and core CS fundamentals."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillGroups.map((group, gi) => {
          const Icon = ICONS[group.icon] ?? Code2;
          return (
            <ScrollReveal key={group.category} delay={gi * 0.08}>
              <div className="card-hover glass-panel h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-medium text-white">{group.category}</h3>
                </div>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-ink-muted">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-faint">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-base-surface2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-amber"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
