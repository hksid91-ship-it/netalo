import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface LocationBadgeProps {
  name: string;
  highlight?: boolean;
}

export default function LocationBadge({ name, highlight = false }: LocationBadgeProps) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -3, scale: 1.03 }}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium shadow-sm transition-colors duration-300",
        highlight
          ? "border-fresh/30 bg-fresh/10 text-freshdark"
          : "border-line bg-white text-ink/80 hover:border-navy/20"
      )}
    >
      <MapPin size={14} className={highlight ? "text-fresh" : "text-navy/60"} />
      {name}
    </motion.div>
  );
}
