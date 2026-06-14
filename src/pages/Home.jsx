import {
  coverageData,
  fleetData,
  images,
  processSteps,
  servicesData,
  statsData,
  testimonialsData,
  whyChooseUs,
} from "../data/siteData";
import { createWhatsAppLink } from "../utils/whatsapp";
import { Button } from "../components/common/Button";
import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { SectionHeader } from "../components/common/SectionHeader";
import { CoverageCard } from "../components/cards/CoverageCard";
import { FleetCard } from "../components/cards/FleetCard";
import { ServiceCard } from "../components/cards/ServiceCard";
import { StatCard } from "../components/cards/StatCard";
import { TestimonialCard } from "../components/cards/TestimonialCard";
import { FAQSection } from "../components/sections/FAQSection";

function HeroSection() {
  return (
    <section className="relative min-h-[78vh] overflow-hidden pt-20 text-white md:min-h-[82vh]">
      <img
        src={images.hero}
        alt="Cargo trucks and containers for professional freight logistics"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-navy/70" />
      <div className="container-shell relative flex min-h-[calc(78vh-5rem)] items-center py-14 md:min-h-[calc(82vh-5rem)]">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20">
            <Icon name="ShieldCheck" className="h-4 w-4 text-accent" />
            Reliable logistics partner across Indonesia
          </p>
          <h1 className="text-5xl font-bold md:text-6xl">
            TransNusa Logistics
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 md:text-xl">
            Fast, secure, and professional logistics services for cargo,
            freight, warehousing, and business distribution across Indonesia.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" variant="orange">
              Get a Quote
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
            <Button
              href={createWhatsAppLink(
                "Hello TransNusa Logistics, I want to request a logistics quote."
              )}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="border-white/40 bg-white text-navy hover:border-white hover:text-primary"
            >
              <Icon name="MessageCircle" className="h-4 w-4" />
              Contact WhatsApp
            </Button>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {["10+ Years Experience", "50+ Business Partners", "Nationwide Delivery Support"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-100"
                >
                  <Icon name="CheckCircle2" className="h-4 w-4 text-accent" />
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="bg-white py-10">
      <div className="container-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Services"
            title="Professional Logistics Services"
            description="Cargo, freight, trucking, warehousing, and distribution support for business-scale shipments."
          />
          <Button href="/services" variant="outline" className="w-fit">
            View All Services
            <Icon name="ArrowRight" className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <img
            src={images.warehouse}
            alt="Warehouse staff preparing logistics packages for shipment"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            loading="lazy"
          />
        </div>
        <div>
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Built for business logistics that need structure"
            description="TransNusa combines prepared vehicles, organized handling, and responsive support for companies moving goods across key Indonesian routes."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-border bg-white p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-primary">
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section-padding bg-navy text-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Process"
          title="How It Works"
          description="A clear workflow from quote request to safe cargo arrival."
          align="center"
          className="[&>h2]:text-white [&>p]:text-slate-300"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-lg border border-white/10 bg-white/5 p-5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-accent">
                <Icon name={step.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FleetPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Fleet"
              title="Flexible fleet options for different cargo needs"
              description="From motorcycle couriers to refrigerated trucks and container freight support, TransNusa presents options for small, medium, and large shipments."
            />
            <Button href="/fleet" className="mt-7 w-fit">
              Explore Fleet
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {fleetData.slice(0, 4).map((fleet) => (
              <FleetCard key={fleet.id} fleet={fleet} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CoveragePreview() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Coverage"
          title="Delivery support across key Indonesian regions"
          description="Major routes include Java, Bali, Sumatra, Kalimantan, Sulawesi, and selected national delivery lanes."
          align="center"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {coverageData.slice(0, 3).map((area) => (
            <CoverageCard key={area.id} area={area} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="/coverage" variant="outline">
            Check Your Route
            <Icon name="ArrowRight" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function TestimonialsPreview() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted by business clients"
          description="Client stories that reflect practical delivery support, responsive communication, and organized business logistics."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonialsData.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesPreview />
      <WhyChooseUs />
      <HowItWorks />
      <FleetPreview />
      <CoveragePreview />
      <TestimonialsPreview />
      <FAQSection />
      <CTASection />
    </>
  );
}
