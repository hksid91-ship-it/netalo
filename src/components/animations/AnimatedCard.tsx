import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  className?: string;
}

export default function AnimatedCard({ className, children, ...props }: AnimatedCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "rounded-2xl border border-line bg-white p-6 shadow-card transition-shadow duration-300 hover:border-navy/20 hover:shadow-lift",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
