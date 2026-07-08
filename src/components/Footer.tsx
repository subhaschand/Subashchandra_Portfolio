import { Github, Linkedin, Code2 } from "lucide-react";
import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-base-border">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-xs text-ink-faint">
          <span className="text-accent-blue">&copy;</span> {new Date().getFullYear()}{" "}
          {personal.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-ink-faint transition-colors hover:text-accent-blue"
          >
            <Github size={17} />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-ink-faint transition-colors hover:text-accent-blue"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={personal.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="text-ink-faint transition-colors hover:text-accent-blue"
          >
            <Code2 size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
