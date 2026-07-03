import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import SectionTitle from "./SectionTitle";
import TrustBadge from "./TrustBadge";
import StaggerContainer from "./animations/StaggerContainer";
import SlideUp from "./animations/SlideUp";
import CountUpStat from "./animations/CountUpStat";
import { advantages, stats } from "@/lib/site";

export default function WhyUs() {
  return (
    <section id="pourquoi-nous" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle
          eyebrow="Pourquoi Netalo"
          title="Pourquoi choisir Netalo ?"
          align="left"
          className="mx-0"
        />
        <p className="mt-2 max-w-2xl text-base text-slate">
          Netalo s'adresse aux clients qui recherchent plus qu'un simple nettoyage : une
          vraie exigence de qualité, de fiabilité et de résultat.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <StaggerContainer stagger={0.08} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {advantages.map((a) => (
              <TrustBadge key={a.title} {...a} />
            ))}
          </StaggerContainer>

          <SlideUp className="relative">
            <div className="relative overflow-hidden rounded-3xl bg-navy p-8 shadow-lift lg:p-10">
              <img
                src="https://loremflickr.com/700/900/cleaning,team"
                alt="Équipe Netalo en intervention"
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-navy/70" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-fresh/15 text-fresh"
              >
                <ShieldCheck size={26} />
              </motion.div>
              <p className="font-display text-xl font-bold text-white">
                Une exigence constante, du premier contact à la livraison.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {stats.map((stat) => (
                  <CountUpStat
                    key={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    className="text-center"
                    valueClassName="font-display text-3xl font-extrabold text-white"
                    labelClassName="mt-1 text-xs text-white/60"
                  />
                ))}
              </div>
            </div>
          </SlideUp>
        </div>
      </div>
    </section>
  );
}
