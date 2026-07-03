import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface CountUpStatProps {
  value: number;
  suffix?: string;
  label?: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export default function CountUpStat({
  value,
  suffix = "",
  label,
  className,
  valueClassName = "font-display text-4xl font-extrabold text-navy md:text-5xl",
  labelClassName = "mt-1 text-sm text-slate",
}: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 24, stiffness: 60 });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) ref.current.textContent = Math.round(latest).toString();
    });
  }, [spring]);

  return (
    <div className={className}>
      <p className={valueClassName}>
        <span ref={ref}>0</span>
        {suffix}
      </p>
      {label && <motion.p className={labelClassName}>{label}</motion.p>}
    </div>
  );
}
