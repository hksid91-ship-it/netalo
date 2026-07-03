import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";

export default function BeforeAfterBlock() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const handleMove = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-3xl border border-line shadow-lift"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      {/* Après */}
      <div className="absolute inset-0">
        <img
          src="https://loremflickr.com/1200/675/office,clean"
          alt="Local professionnel propre après intervention Netalo"
          className="h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-fresh">Après</p>
          <p className="text-sm text-white/90">Espace propre, sain et prêt à l'usage</p>
        </div>
      </div>

      {/* Avant, clippé */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src="https://loremflickr.com/1200/675/messy,room"
          alt="Local en désordre avant intervention de nettoyage Netalo"
          className="h-full w-full object-cover grayscale contrast-90 brightness-90"
          draggable={false}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Avant</p>
          <p className="text-sm text-white/90">Chantier brut, poussières et résidus</p>
        </div>
      </div>

      {/* Curseur */}
      <motion.div
        drag="x"
        dragConstraints={containerRef}
        dragElastic={0}
        dragMomentum={false}
        onDrag={(_, info) => handleMove(info.point.x)}
        className="absolute top-0 z-10 flex h-full w-11 -translate-x-1/2 cursor-ew-resize items-center justify-center"
        style={{ left: `${position}%` }}
      >
        <div className="absolute h-full w-0.5 bg-white shadow-[0_0_0_1px_rgba(10,27,46,0.1)]" />
        <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-lift">
          <ArrowLeftRight size={18} />
        </div>
      </motion.div>
    </div>
  );
}
