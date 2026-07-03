import { Star } from "lucide-react";
import SectionTitle from "./SectionTitle";
import AnimatedCard from "./animations/AnimatedCard";
import StaggerContainer from "./animations/StaggerContainer";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-content px-6 lg:px-10">
        <SectionTitle eyebrow="Confiance" title="Ils nous font confiance" />

        <StaggerContainer
          stagger={0.1}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <AnimatedCard key={t.name} className="flex h-full flex-col bg-white">
              <div className="flex gap-1 text-fresh">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/85">"{t.text}"</p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-xs text-slate">{t.role}</p>
              </div>
            </AnimatedCard>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
