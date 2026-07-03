import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";

const SWEEP_DURATION = 1.3;
const SWEEP_DELAY = 0.25;
const BURST_AT = SWEEP_DELAY + SWEEP_DURATION * 0.86;
const HOLD = 0.35;

const BURST_COLORS = ["#0FA968", "#F2A93B", "#14919B", "#F2665B"];

function MopIcon() {
  return (
    <svg width="58" height="86" viewBox="0 0 58 86" className="-rotate-[14deg] drop-shadow-lg">
      <rect x="24" y="0" width="6" height="48" rx="3" fill="#0F2A4D" />
      <path d="M8 46 Q29 36 50 46 L54 64 Q29 76 4 64 Z" fill="#0FA968" />
      <path d="M10 62 Q29 72 48 62 L50 70 Q29 80 8 70 Z" fill="#0B8A54" opacity="0.75" />
    </svg>
  );
}

function ColorBurst({ trigger }: { trigger: boolean }) {
  const particles = Array.from({ length: 12 });
  return (
    <div className="absolute right-[8%] top-1/2 h-0 w-0 -translate-y-1/2">
      {particles.map((_, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const distance = 60 + (i % 3) * 26;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={trigger ? { opacity: [0, 1, 0], scale: [0, 1, 0.3], x, y } : undefined}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.02 }}
            className="absolute h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: BURST_COLORS[i % BURST_COLORS.length] }}
          />
        );
      })}
    </div>
  );
}

export default function IntroClean() {
  const [show, setShow] = useState(false);
  const [sweeping, setSweeping] = useState(false);
  const [bursting, setBursting] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    setShow(true);
    const start = requestAnimationFrame(() => setSweeping(true));
    const burstTimer = window.setTimeout(() => setBursting(true), BURST_AT * 1000);
    const totalMs = (SWEEP_DELAY + SWEEP_DURATION + HOLD) * 1000;
    const timer = window.setTimeout(() => setShow(false), totalMs);

    return () => {
      cancelAnimationFrame(start);
      window.clearTimeout(burstTimer);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-clean"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden bg-mist"
          aria-hidden="true"
        >
          {/* Voile "sale" balayé de gauche à droite */}
          <motion.div
            initial={{ clipPath: "inset(0 0% 0 0%)" }}
            animate={sweeping ? { clipPath: "inset(0 0% 0 100%)" } : undefined}
            transition={{ duration: SWEEP_DURATION, delay: SWEEP_DELAY, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 bg-gradient-to-br from-slate-300 via-slate-200 to-slate-300"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(10,27,46,0.05) 0px, rgba(10,27,46,0.05) 2px, transparent 2px, transparent 10px)",
            }}
          />

          {/* Traînée colorée + serpillère */}
          <motion.div
            initial={{ left: "-12%" }}
            animate={sweeping ? { left: "112%" } : undefined}
            transition={{ duration: SWEEP_DURATION, delay: SWEEP_DELAY, ease: [0.65, 0, 0.35, 1] }}
            className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center"
          >
            <div className="h-72 w-56 rounded-full bg-[conic-gradient(from_90deg,transparent,#0FA968_25%,#14919B_45%,#F2A93B_65%,transparent_85%)] opacity-60 blur-2xl" />
            <div className="-ml-40 h-64 w-32 rounded-full bg-gradient-to-r from-transparent via-white/85 to-white blur-xl" />
            <div className="-ml-6">
              <MopIcon />
            </div>
            <ColorBurst trigger={bursting} />
          </motion.div>

          {/* Logo au centre */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
            transition={{ duration: SWEEP_DELAY + SWEEP_DURATION + HOLD, times: [0, 0.22, 0.75, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Logo className="scale-125" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
