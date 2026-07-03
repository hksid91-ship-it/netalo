import SectionTitle from "./SectionTitle";
import LocationBadge from "./LocationBadge";
import StaggerContainer from "./animations/StaggerContainer";
import { zones } from "@/lib/site";

export default function Zones() {
  return (
    <section id="zones" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle
          eyebrow="Couverture géographique"
          title="Zones d'intervention"
          description="Netalo intervient à Plaisir, dans les Yvelines et plus largement en Île-de-France pour les professionnels, copropriétés et chantiers."
        />

        <StaggerContainer
          stagger={0.06}
          className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-3"
        >
          {zones.map((zone, i) => (
            <LocationBadge key={zone} name={zone} highlight={i === 0 || i === zones.length - 1} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
