import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface TrustBadgeProps {
  icon: string;
  title: string;
}

export default function TrustBadge({ icon, title }: TrustBadgeProps) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.CheckCircle2;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ x: 4 }}
      className="flex items-center gap-3.5 rounded-xl border border-line bg-white px-4 py-3.5 shadow-sm transition-shadow duration-300 hover:shadow-card"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-fresh/10 text-fresh">
        <Icon size={18} />
      </div>
      <p className="text-sm font-semibold text-ink">{title}</p>
    </motion.div>
  );
}
