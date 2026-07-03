import ScrollReveal from "./animations/ScrollReveal";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionTitleProps) {
  return (
    <ScrollReveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-block text-xs font-bold uppercase tracking-[0.18em]",
            dark ? "text-fresh" : "text-fresh"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-extrabold tracking-tight md:text-4xl",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-base", dark ? "text-white/70" : "text-slate")}>
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
