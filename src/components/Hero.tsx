"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { personal } from "@/lib/data";
import ParticleField from "./ui/ParticleField";

const ROLES = [
  "Java Backend Developer",
  "Spring Boot Developer",
  "Full Stack Developer",
];

/** Simple typewriter cycling through role titles — the terminal's "status line". */
function useTypewriter(words: string[], speed = 55, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-fade-bottom" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-glow-blue blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-[28rem] w-[28rem] rounded-full bg-glow-amber blur-3xl" />
      <div className="pointer-events-none absolute inset-0">
        <ParticleField density={45} />
      </div>

      <div className="section-shell relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: intro copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-base-border bg-base-surface/60 px-4 py-1.5 font-mono text-xs text-accent-green">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
            </span>
            Open to opportunities
          </div>

          <h1 className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{personal.name}</span>.
            <br />I build backends that hold up.
          </h1>

          <div className="mt-5 flex h-8 items-center font-mono text-lg text-accent-blue sm:text-xl">
            <span>{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-accent-blue" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            I design and ship REST APIs, backend systems, and full-stack features with
            Java, Spring Boot, React, MySQL, and MongoDB — with an emphasis on clean
            architecture, sound data structures, and code a teammate can trust.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View my work
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-2 font-mono text-xs text-ink-faint">
            <MapPin size={14} className="text-accent-blue" />
            {personal.location}
          </div>
        </motion.div>

        {/* Right: signature code-editor window */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-glow-blue opacity-60 blur-2xl" />
          <div className="glass-panel relative overflow-hidden shadow-2xl shadow-black/40">
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-base-border bg-base-surface2/80 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-accent-rose/80" />
                <span className="h-3 w-3 rounded-full bg-accent-amber/80" />
                <span className="h-3 w-3 rounded-full bg-accent-green/80" />
              </div>
              <span className="font-mono text-xs text-ink-faint">About.java</span>
              <span className="w-10" />
            </div>

            {/* Code content */}
            <div className="flex font-mono text-[13px] leading-relaxed sm:text-sm">
              <div
                className="select-none px-3 py-5 text-right text-ink-faint/70"
                aria-hidden="true"
              >
                {Array.from({ length: 16 }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <pre className="flex-1 overflow-x-auto py-5 pr-5">
                <code>
                  <span className="text-accent-rose">public class</span>{" "}
                  <span className="text-accent-amber">Developer</span> {"{"}
                  {"\n\n"}
                  {"    "}
                  <span className="text-ink-faint">{"// Core identity"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-accent-rose">private</span>{" "}
                  <span className="text-accent-blue">String</span> name ={" "}
                  <span className="text-accent-green">&quot;{personal.name}&quot;</span>;
                  {"\n"}
                  {"    "}
                  <span className="text-accent-rose">private</span>{" "}
                  <span className="text-accent-blue">String</span> role ={" "}
                  <span className="text-accent-green">&quot;Java Backend Developer&quot;</span>;
                  {"\n"}
                  {"    "}
                  <span className="text-accent-rose">private</span>{" "}
                  <span className="text-accent-blue">String</span>[] stack = {"{"}
                  {"\n"}
                  {"        "}
                  <span className="text-accent-green">&quot;Java&quot;</span>,{" "}
                  <span className="text-accent-green">&quot;Spring Boot&quot;</span>,{" "}
                  <span className="text-accent-green">&quot;React&quot;</span>,
                  {"\n"}
                  {"        "}
                  <span className="text-accent-green">&quot;MySQL&quot;</span>,{" "}
                  <span className="text-accent-green">&quot;MongoDB&quot;</span>
                  {"\n"}
                  {"    "}
                  {"};"}
                  {"\n\n"}
                  {"    "}
                  <span className="text-ink-faint">{"// What I care about"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-accent-rose">void</span>{" "}
                  <span className="text-accent-blue">buildSoftware</span>() {"{"}
                  {"\n"}
                  {"        "}cleanArchitecture();
                  {"\n"}
                  {"        "}solveRealProblems();
                  {"\n"}
                  {"        "}keepLearning();
                  {"\n"}
                  {"    "}
                  {"}"}
                  {"\n"}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>

          {/* Floating tech chips */}
          <motion.div
            className="glass-panel absolute -left-6 -top-6 hidden px-3 py-2 font-mono text-xs text-accent-blue shadow-lg sm:block"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            Spring Boot
          </motion.div>
          <motion.div
            className="glass-panel absolute -bottom-5 -right-4 hidden px-3 py-2 font-mono text-xs text-accent-amber shadow-lg sm:block"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            REST APIs
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink-faint sm:flex"
      >
        Scroll
        <ArrowDown size={14} className="animate-bounce text-accent-blue" />
      </a>
    </section>
  );
}
