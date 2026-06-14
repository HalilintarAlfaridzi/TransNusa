import { CoverageCard } from "../components/cards/CoverageCard";
import { Button } from "../components/common/Button";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { coverageData, images } from "../data/siteData";
import { createWhatsAppLink } from "../utils/whatsapp";

export function Coverage() {
  return (
    <>
      <PageHero
        eyebrow="Coverage Area"
        title="Coverage Area"
        description="Supporting business delivery across key regions in Indonesia, including Java, Bali, Sumatra, Kalimantan, Sulawesi, and selected national routes."
      >
        <Button
          href={createWhatsAppLink(
            "Hello TransNusa Logistics, can you help me check delivery coverage?"
          )}
          target="_blank"
          rel="noreferrer"
          variant="orange"
        >
          <Icon name="MessageCircle" className="h-4 w-4" />
          Ask Coverage on WhatsApp
        </Button>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Regions"
              title="Main logistics corridors and selected national lanes"
              description="The coverage page helps visitors quickly understand the service regions, main cities, and logistics support available for each route group."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {coverageData.map((area) => (
                <div
                  key={area.region}
                  className="rounded-lg border border-border bg-surface p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon name="MapPin" className="h-5 w-5 text-accent" />
                    <h3 className="font-bold text-navy">{area.region}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {area.cities.slice(0, 3).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <img
            src={images.containers}
            alt="Shipping containers used for national logistics routes"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Coverage Details"
            title="Region cards"
            description="Each region includes main cities, available service types, and practical route notes."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coverageData.map((area) => (
              <CoverageCard key={area.id} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="container-shell grid gap-8 py-14 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-bold">
              Need delivery outside our listed area?
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              Ask the team about route consultation, custom business delivery,
              and selected national freight lanes.
            </p>
          </div>
          <Button
            href={createWhatsAppLink(
              "Hello TransNusa Logistics, I want to ask about custom route coverage."
            )}
            target="_blank"
            rel="noreferrer"
            variant="orange"
          >
            <Icon name="MessageCircle" className="h-4 w-4" />
            Ask Coverage
          </Button>
        </div>
      </section>

      <CTASection
        title="Check whether your route is supported"
        description="Share your pickup city, destination city, service type, and shipment schedule with the TransNusa team."
        primaryLabel="Request Route Quote"
      />
    </>
  );
}
