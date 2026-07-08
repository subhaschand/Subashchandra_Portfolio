import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={`mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="eyebrow mb-3">{`// ${eyebrow}`}</p>
      <h2 className="text-3xl sm:text-4xl font-semibold text-white">{title}</h2>
      {description && (
        <p className="mt-4 text-ink-muted leading-relaxed">{description}</p>
      )}
    </ScrollReveal>
  );
}
