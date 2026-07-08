"use client";

import {
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiGit,
  SiGithub,
  SiPostman,
  SiIntellijidea,
  SiHibernate,
  SiNextdotjs,
} from "react-icons/si";
import { IconType } from "react-icons";
import { techStack } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";

const ICONS: Record<string, IconType> = {
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiGit,
  SiGithub,
  SiPostman,
  SiIntellijidea,
  SiHibernate,
  SiNextdotjs,
};

export default function TechStack() {
  const loopItems = [...techStack, ...techStack];

  return (
    <section className="border-y border-base-border bg-base-surface/40 py-16">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I reach for"
          align="left"
        />
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base-bg to-transparent" />

        <div className="flex w-max animate-marquee gap-4">
          {loopItems.map((tech, i) => {
            const Icon = ICONS[tech.icon];
            return (
              <div
                key={`${tech.name}-${i}`}
                className="card-hover glass-panel flex items-center gap-3 px-5 py-3 whitespace-nowrap"
              >
                {Icon && <Icon size={20} className="text-accent-blue" />}
                <span className="font-mono text-sm text-ink-muted">{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
