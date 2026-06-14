import { useMemo, useState } from "react";
import { CoverageCard } from "../components/cards/CoverageCard";
import { ServiceCard } from "../components/cards/ServiceCard";
import { Button } from "../components/common/Button";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { coverageData, processSteps, servicesData } from "../data/siteData";

const categories = ["All", ...new Set(servicesData.map((item) => item.category))];

export function Services() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return servicesData;
    return servicesData.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Professional Logistics Services"
        description="Flexible logistics solutions for cargo, freight, warehousing, last-mile delivery, cold chain movement, express shipment, and business distribution."
      >
        <Button href="/contact#quote">
          Request Service Quote
          <Icon name="ArrowRight" className="h-4 w-4" />
        </Button>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Service List"
              title="Choose the logistics support your shipment needs"
              description="Each service is written for a business audience with use cases and key benefits."
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={[
                    "rounded-full px-4 py-2 text-sm font-bold transition",
                    activeCategory === category
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-primary",
                  ].join(" ")}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} detailed />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Process"
            title="From service request to delivery handoff"
            description="The same structured process supports cargo delivery, trucking, storage, and distribution workflows."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="card-surface p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {index + 1}
                </span>
                <Icon name={step.icon} className="mt-5 h-7 w-7 text-accent" />
                <h3 className="mt-4 font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Routes"
            title="Service coverage highlights"
            description="Common business routes include high-volume corridors and selected inter-island support."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {coverageData.slice(0, 3).map((area) => (
              <CoverageCard key={area.id} area={area} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need the right service mix for your shipment?"
        description="Request a service quote and match your cargo with the right delivery, freight, storage, or distribution option."
        primaryLabel="Request Service Quote"
      />
    </>
  );
}
