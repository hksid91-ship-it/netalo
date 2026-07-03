import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface ProcessStepProps {
  number: string;
  icon: string;
  title: string;
  description: string;
  orientation?: "vertical" | "horizontal";
}

export default function ProcessStep({
  number,
  icon,
  title,
  description,
  orientation = "horizontal",
}: ProcessStepProps) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.CheckCircle2;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className={
        orientation === "horizontal"
          ? "relative flex flex-col items-center text-center"
          : "relative flex items-start gap-4"
      }
    >
      <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy text-white shadow-soft">
        <Icon size={22} />
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-fresh text-[11px] font-bold text-white">
          {number}
        </span>
      </div>
      <div className={orientation === "horizontal" ? "mt-5 max-w-[200px]" : "pb-8"}>
        <h3 className="font-display text-base font-bold text-ink">{title}</h3>
        <p className="mt-1.5 text-sm text-slate">{description}</p>
      </div>
    </motion.div>
  );
}
