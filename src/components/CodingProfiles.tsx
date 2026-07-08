import { SiGithub, SiLeetcode, SiHackerrank } from "react-icons/si";
import { IconType } from "react-icons";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { codingProfiles } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

// LinkedIn isn't available in the simple-icons set react-icons ships, so we
// fall back to the lucide-react glyph for that one card.
const ICONS: Record<string, IconType> = {
  SiGithub,
  SiLinkedin: Linkedin as unknown as IconType,
  SiLeetcode,
  SiHackerrank,
};

export default function CodingProfiles() {
  return (
    <section className="section-shell py-24 sm:py-32">
      <SectionHeading eyebrow="08 · Elsewhere" title="Find me online" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {codingProfiles.map((profile, i) => {
          const Icon = ICONS[profile.icon];
          const isLive = Boolean(profile.url);
          const Wrapper = isLive ? "a" : "div";

          return (
            <ScrollReveal key={profile.name} delay={i * 0.08}>
              <Wrapper
                {...(isLive
                  ? { href: profile.url as string, target: "_blank", rel: "noreferrer" }
                  : {})}
                className={`card-hover glass-panel group flex h-full flex-col p-6 ${
                  isLive ? "cursor-pointer" : "opacity-70"
                }`}
                title={isLive ? undefined : "Add your profile URL in src/lib/data.ts"}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue">
                    {Icon && <Icon size={20} />}
                  </div>
                  {isLive && (
                    <ArrowUpRight
                      size={16}
                      className="text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-blue"
                    />
                  )}
                </div>
                <h3 className="font-medium text-white">{profile.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {profile.description}
                </p>
                {!isLive && (
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-wide text-accent-amber">
                    Link coming soon
                  </p>
                )}
              </Wrapper>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
