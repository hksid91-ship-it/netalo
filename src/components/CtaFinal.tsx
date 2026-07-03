import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedButton from "./animations/AnimatedButton";
import ScrollReveal from "./animations/ScrollReveal";
import ContactForm from "./ContactForm";
import { contact } from "@/lib/site";

export default function CtaFinal() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-fresh/10 blur-3xl" />
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 top-1/3 h-64 w-64 rounded-full bg-navylight/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-content px-6 lg:px-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Besoin d'un nettoyage professionnel fiable et soigné ?
          </h2>
          <p className="mt-4 text-base text-white/70">
            Contactez Netalo pour obtenir un devis adapté à votre besoin, que ce soit pour un
            chantier, une copropriété ou des locaux professionnels.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="#contact-form">
              <AnimatedButton variant="primary" className="w-full bg-fresh hover:bg-freshdark sm:w-auto">
                Demander un devis
                <ArrowRight size={16} />
              </AnimatedButton>
            </a>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              <AnimatedButton variant="ghost" className="w-full sm:w-auto">
                <Phone size={16} />
                Nous contacter
              </AnimatedButton>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} id="contact-form" className="mx-auto mt-16 max-w-2xl scroll-mt-28">
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
