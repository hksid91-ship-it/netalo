import { motion } from "framer-motion";
import { ArrowRight, Building2, HardHat, CheckCircle2 } from "lucide-react";
import AnimatedButton from "./animations/AnimatedButton";
import StaggerContainer from "./animations/StaggerContainer";
import { fadeUp, EASE } from "@/lib/motion";
import { trustBadges } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-mist pb-24 pt-36 lg:pb-32 lg:pt-44"
    >
      {/* Formes décoratives */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-fresh/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-10%] left-[-8%] h-[360px] w-[360px] rounded-full bg-navy/10 blur-3xl" />

      <div className="mx-auto grid max-w-content items-center gap-16 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink md:text-5xl lg:text-[3.4rem]"
          >
            Nettoyage professionnel premium en{" "}
            <span className="text-navy">Île-de-France</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="mt-6 max-w-xl text-lg text-slate"
          >
            Netalo accompagne les entreprises, copropriétés et chantiers avec des
            prestations de nettoyage rigoureuses, fiables et haut de gamme.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a href="#contact">
              <AnimatedButton variant="primary" className="w-full sm:w-auto">
                Demander un devis
                <ArrowRight size={16} />
              </AnimatedButton>
            </a>
            <a href="#services">
              <AnimatedButton variant="secondary" className="w-full sm:w-auto">
                Découvrir nos services
              </AnimatedButton>
            </a>
          </motion.div>

          <StaggerContainer
            stagger={0.12}
            delayChildren={0.55}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            {trustBadges.map((badge) => (
              <motion.div
                key={badge}
                variants={fadeUp}
                className="flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 text-sm font-medium text-ink/80 shadow-sm"
              >
                <CheckCircle2 size={16} className="text-fresh" />
                {badge}
              </motion.div>
            ))}
          </StaggerContainer>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-lift">
            <motion.img
              src="https://loremflickr.com/900/1125/office,cleaning"
              alt="Bureaux professionnels nettoyés par Netalo"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
            className="absolute -left-6 bottom-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-lift"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fresh/10 text-fresh">
              <HardHat size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Fin de chantier</p>
              <p className="text-xs text-slate">Prêt à livrer</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
            className="absolute -right-4 top-8 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-lift"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy/10 text-navy">
              <Building2 size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Bureaux &amp; copropriétés</p>
              <p className="text-xs text-slate">Entretien régulier</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
