import { TestimonialCard } from "../components/cards/TestimonialCard";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { testimonialsData } from "../data/siteData";

const sectors = [
  "Retail companies",
  "E-commerce sellers",
  "Manufacturers",
  "Import and export businesses",
  "Warehouse users",
  "Food distribution teams",
];

export function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What Our Clients Say"
        description="Social proof from business profiles that represent retail, e-commerce, manufacturing, warehouse, procurement, and distribution needs."
      />

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Client Stories"
            title="Feedback from logistics-focused businesses"
            description="These testimonials communicate the trust and professionalism expected from a business logistics partner."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonialsData.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Business Sectors"
            title="Built for different shipment needs"
            description="TransNusa Logistics presents support for clients that need recurring delivery, large cargo movement, storage, and careful product handling."
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sector) => (
              <article key={sector} className="card-surface p-6">
                <Icon name="Building2" className="h-7 w-7 text-primary" />
                <h3 className="mt-4 text-lg font-bold text-navy">{sector}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Start your logistics partnership"
        description="Connect with the TransNusa team to discuss cargo delivery, freight, trucking, storage, and route planning."
        primaryLabel="Start Your Logistics Partnership"
      />
    </>
  );
}
