import { motion, type HTMLMotionProps } from "framer-motion";
import { slideUp } from "@/lib/motion";

interface SlideUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

export default function SlideUp({ delay = 0, children, ...props }: SlideUpProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={slideUp}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
