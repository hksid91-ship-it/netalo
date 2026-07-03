import SectionTitle from "./SectionTitle";
import BeforeAfterBlock from "./BeforeAfterBlock";
import ScrollReveal from "./animations/ScrollReveal";

export default function BeforeAfter() {
  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle
          eyebrow="Résultat"
          title="Un résultat visible dès la première intervention"
          description="Du chantier brut à l'espace prêt à être livré, Netalo assure une remise en état soignée, rigoureuse et professionnelle."
        />

        <ScrollReveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <BeforeAfterBlock />
          <p className="mt-4 text-center text-xs text-slate">
            Faites glisser le curseur pour comparer avant / après
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
