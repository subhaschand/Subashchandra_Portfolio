"use client";

import { useEffect, useState } from "react";
import { Github, ExternalLink, Star, GitFork, RefreshCw, AlertCircle } from "lucide-react";
import { personal } from "@/lib/data";
import { GithubRepo } from "@/types";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";

// Repos that are learning exercises / duplicates rather than portfolio-worthy work.
// Add repo names here to hide them from this section.
const EXCLUDE_REPOS = new Set<string>([
  "bit",
  "TODO-PROJECT",
  "AI-BOT-",
  "rock-paper-scissor-Game",
  "birthday-audio",
  `${personal.githubUsername}`, // profile README repo
]);

type Status = "loading" | "success" | "error";

export default function GithubRepos() {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;

    async function loadRepos() {
      setStatus("loading");
      try {
        const res = await fetch(
          `https://api.github.com/users/${personal.githubUsername}/repos?per_page=100&sort=updated`,
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
        const data: GithubRepo[] = await res.json();

        const curated = data
          .filter((r) => !r.fork && !r.archived)
          .filter((r) => !EXCLUDE_REPOS.has(r.name))
          .sort((a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name))
          .slice(0, 6);

        if (!cancelled) {
          setRepos(curated);
          setStatus("success");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    loadRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="04 · Open Source"
        title="From my GitHub"
        description="Pulled live from my GitHub profile — forks and learning-exercise repos are filtered out automatically."
      />

      {status === "loading" && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass-panel h-44 animate-pulse p-6">
              <div className="h-4 w-2/3 rounded bg-base-surface2" />
              <div className="mt-3 h-3 w-full rounded bg-base-surface2" />
              <div className="mt-2 h-3 w-4/5 rounded bg-base-surface2" />
            </div>
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="glass-panel flex flex-col items-center gap-3 p-10 text-center">
          <AlertCircle className="text-accent-amber" />
          <p className="text-ink-muted">
            Couldn&apos;t load repositories live right now (GitHub&apos;s public API may be
            rate-limited).
          </p>
          <a href={personal.socials.github} target="_blank" rel="noreferrer" className="btn-secondary">
            <Github size={16} /> View GitHub profile directly
          </a>
          {/* TODO: If you'd rather hardcode featured repos instead of live-fetching,
              replace this component's data with a static array in src/lib/data.ts. */}
        </div>
      )}

      {status === "success" && repos.length === 0 && (
        <div className="glass-panel p-10 text-center text-ink-muted">
          No standout public repositories found yet.
          <br />
          <span className="font-mono text-xs text-ink-faint">
            Push a project and it&apos;ll show up here automatically — or add one manually to
            EXCLUDE_REPOS / a static list in src/components/GithubRepos.tsx.
          </span>
        </div>
      )}

      {status === "success" && repos.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <ScrollReveal key={repo.id} delay={i * 0.06}>
              <div className="card-hover glass-panel flex h-full flex-col p-6">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="font-medium text-white">{repo.name}</h3>
                  <Github size={18} className="shrink-0 text-ink-faint" />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-ink-muted">
                  {repo.description || "No description provided."}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 font-mono text-xs text-ink-faint">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-accent-blue" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1 justify-center !py-2 text-xs"
                  >
                    <Github size={14} /> Code
                  </a>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex-1 justify-center !py-2 text-xs"
                    >
                      <ExternalLink size={14} /> Live
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <a href={personal.socials.github} target="_blank" rel="noreferrer" className="btn-secondary">
          <RefreshCw size={14} /> See all repositories on GitHub
        </a>
      </div>
    </section>
  );
}
