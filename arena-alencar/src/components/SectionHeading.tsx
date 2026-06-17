type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

const tones = {
  dark: {
    title: "text-white",
    description: "text-white/70"
  },
  light: {
    title: "text-arena-black",
    description: "text-arena-black/65"
  }
};

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "dark" }: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-arena-pink">{eyebrow}</p>
      <h2 className={`text-3xl font-black leading-tight sm:text-4xl ${tones[tone].title}`}>{title}</h2>
      {description ? <p className={`mt-4 text-base leading-7 ${tones[tone].description}`}>{description}</p> : null}
    </div>
  );
}
