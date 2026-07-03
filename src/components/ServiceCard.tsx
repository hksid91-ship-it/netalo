import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import AnimatedCard from "./animations/AnimatedCard";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  image: string;
  accent?: "fresh" | "navy" | "amber" | "coral" | "teal";
}

const accentStyles = {
  fresh: {
    badge: "group-hover:bg-fresh",
    ring: "group-hover:ring-fresh/40",
    tint: "from-fresh/50",
    dot: "bg-fresh",
  },
  navy: {
    badge: "group-hover:bg-navy",
    ring: "group-hover:ring-navy/40",
    tint: "from-navy/50",
    dot: "bg-navy",
  },
  amber: {
    badge: "group-hover:bg-amber",
    ring: "group-hover:ring-amber/40",
    tint: "from-amber/50",
    dot: "bg-amber",
  },
  coral: {
    badge: "group-hover:bg-coral",
    ring: "group-hover:ring-coral/40",
    tint: "from-coral/50",
    dot: "bg-coral",
  },
  teal: {
    badge: "group-hover:bg-teal",
    ring: "group-hover:ring-teal/40",
    tint: "from-teal/50",
    dot: "bg-teal",
  },
} as const;

export default function ServiceCard({
  icon,
  title,
  description,
  image,
  accent = "fresh",
}: ServiceCardProps) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.Sparkles;
  const styles = accentStyles[accent];

  return (
    <AnimatedCard
      variants={fadeUp}
      className={cn(
        "group h-full overflow-hidden p-0 ring-1 ring-transparent transition-shadow duration-300",
        styles.ring
      )}
    >
      <div className="relative h-36 w-full overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t via-ink/10 to-transparent opacity-90 transition-colors duration-300",
            styles.tint
          )}
        />
        <span className={cn("absolute right-3 top-3 h-2 w-2 rounded-full", styles.dot)} />
        <motion.div
          whileHover={{ rotate: -6, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className={cn(
            "absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-navy shadow-lift transition-colors duration-300 group-hover:text-white",
            styles.badge
          )}
        >
          <Icon size={20} />
        </motion.div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate">{description}</p>
      </div>
    </AnimatedCard>
  );
}
