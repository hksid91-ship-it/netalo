import { motion, type HTMLMotionProps } from "framer-motion";
import { staggerContainer } from "@/lib/motion";

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  stagger?: number;
  delayChildren?: number;
}

export default function StaggerContainer({
  stagger = 0.12,
  delayChildren = 0,
  children,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer(stagger, delayChildren)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
