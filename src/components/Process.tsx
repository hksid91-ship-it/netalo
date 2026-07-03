import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import ProcessStep from "./ProcessStep";
import StaggerContainer from "./animations/StaggerContainer";
import { processSteps } from "@/lib/site";

export default function Process() {
  return (
    <section id="processus" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle
          eyebrow="Notre méthode"
          title="Comment ça marche ?"
          description="Un processus simple, transparent et rapide, du premier contact à l'intervention."
        />

        {/* Desktop : timeline horizontale */}
        <StaggerContainer
          stagger={0.15}
          className="relative mt-20 hidden lg:grid lg:grid-cols-5 lg:gap-6"
        >
          <div className="absolute left-[10%] right-[10%] top-7 h-px bg-line" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-[10%] right-[10%] top-7 h-px bg-fresh"
          />
          {processSteps.map((step) => (
            <ProcessStep key={step.number} {...step} orientation="horizontal" />
          ))}
        </StaggerContainer>

        {/* Mobile : timeline verticale */}
        <StaggerContainer stagger={0.15} className="relative mt-14 flex flex-col lg:hidden">
          <div className="absolute bottom-8 left-7 top-2 w-px bg-line" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-8 left-7 top-2 w-px bg-fresh"
          />
          {processSteps.map((step) => (
            <ProcessStep key={step.number} {...step} orientation="vertical" />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
