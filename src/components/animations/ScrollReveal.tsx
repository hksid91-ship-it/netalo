import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

// AnimatedSection — reveal générique utilisé pour encadrer chaque section de page
export default function ScrollReveal({ delay = 0, children, ...props }: ScrollRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeUp}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
