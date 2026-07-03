import SectionTitle from "./SectionTitle";
import ServiceCard from "./ServiceCard";
import StaggerContainer from "./animations/StaggerContainer";
import { services } from "@/lib/site";

const accents = ["fresh", "navy", "amber", "coral", "teal", "fresh", "navy", "amber"] as const;

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 lg:py-32">
      {/* Fond coloré "wahou" */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-fresh/15 blur-3xl" />
      <div className="pointer-events-none absolute right-[-6%] top-1/3 h-80 w-80 rounded-full bg-amber/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-15%] left-1/3 h-96 w-96 rounded-full bg-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-64 w-64 rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle
          eyebrow="Nos prestations"
          title="Nos services de nettoyage professionnel"
          description="Des prestations pensées pour les professionnels : chantiers, copropriétés, bureaux et locaux commerciaux."
        />

        <StaggerContainer
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} accent={accents[i % accents.length]} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
