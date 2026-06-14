import { FleetCard } from "../components/cards/FleetCard";
import { Button } from "../components/common/Button";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { fleetData, images } from "../data/siteData";

const safetyPoints = [
  "Scheduled vehicle checks",
  "Cargo protection procedures",
  "Trained drivers and couriers",
  "Pickup and handoff coordination",
];

export function Fleet() {
  return (
    <>
      <PageHero
        eyebrow="Fleet"
        title="Our Fleet"
        description="Flexible fleet options for different delivery, cargo, freight, last-mile, and temperature-controlled shipment needs."
      >
        <Button href="/contact#quote">
          Find the Right Fleet
          <Icon name="ArrowRight" className="h-4 w-4" />
        </Button>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Vehicle Options"
            title="Prepared for small, medium, and large shipments"
            description="Fleet descriptions show how TransNusa can present capability for local delivery, retail stock movement, industrial freight, warehouse transfer, and cold chain logistics."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fleetData.map((fleet) => (
              <FleetCard key={fleet.id} fleet={fleet} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <img
            src={images.truck}
            alt="Business logistics truck on a delivery route"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            loading="lazy"
          />
          <div>
            <SectionHeader
              eyebrow="Capability"
              title="Fleet support for recurring business operations"
              description="Fleet planning can align with cargo volume, pickup schedule, destination type, and handling requirements for different business sectors."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Retail branch delivery",
                "Warehouse transfer",
                "Manufacturing distribution",
                "Cold chain delivery",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-border bg-white p-4"
                >
                  <Icon name="CheckCircle2" className="h-5 w-5 text-success" />
                  <span className="text-sm font-bold text-navy">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Safety"
            title="Maintenance and handling standards"
            description="The fleet page emphasizes practical credibility through maintenance, cargo protection, and trained delivery support."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {safetyPoints.map((point) => (
              <article key={point} className="card-surface p-6 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-accent">
                  <Icon name="ShieldCheck" className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-bold text-navy">{point}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Match your shipment with the right vehicle"
        description="Share your cargo size, pickup area, destination, and delivery timeline to prepare the right fleet recommendation."
        primaryLabel="Find the Right Fleet"
      />
    </>
  );
}
