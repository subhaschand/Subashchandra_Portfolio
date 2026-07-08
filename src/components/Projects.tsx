import { ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

export default function Projects() {
  return (
    <section id="projects" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="03 · Projects"
        title="Things I've built"
        description="A couple of projects that show how I think about backend architecture, data, and turning a rough idea into a working product."
      />

      <div className="space-y-8">
        {projects.map((project, i) => (
          <ScrollReveal key={project.slug} delay={i * 0.1}>
            <article className="card-hover glass-panel grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1.4fr]">
              <div>
                <span className="font-mono text-xs text-ink-faint">{project.date}</span>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
                <p className="mt-2 text-accent-blue">{project.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-base-border bg-base-surface2/60 px-3 py-1 font-mono text-xs text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.githubUrl ? (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                      <Github size={16} /> View code
                    </a>
                  ) : (
                    <span
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-base-border px-5 py-2.5 font-mono text-xs text-ink-faint"
                      title="Add your repository URL in src/lib/data.ts"
                    >
                      <Github size={14} /> Repo link — add in data.ts
                    </span>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                      <ExternalLink size={16} /> Live demo
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-base-border bg-base-surface2/50 p-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
                  Key features
                </p>
                <ul className="space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
