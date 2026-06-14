import { CTASection } from "../components/common/CTASection";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { StatCard } from "../components/cards/StatCard";
import { images, statsData, whyChooseUs } from "../data/siteData";

const values = [
  "Reliability",
  "Safety",
  "Speed",
  "Transparency",
  "Professional service",
  "Customer support",
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About TransNusa Logistics"
        description="Delivering reliable logistics solutions for modern businesses that need organized cargo, freight, warehouse, and distribution support."
      />

      <section className="section-padding bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Company"
              title="A professional logistics profile for Indonesian business delivery"
              description="TransNusa Logistics is positioned as a reliable logistics partner for companies and individuals who need professional delivery and distribution services across Indonesia."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-lg border border-border bg-surface p-6">
                <h3 className="text-xl font-bold text-navy">Mission</h3>
                <p className="mt-3 leading-7 text-muted">
                  Provide reliable, safe, and efficient logistics solutions for
                  cargo, freight, trucking, warehousing, and distribution needs.
                </p>
              </article>
              <article className="rounded-lg border border-border bg-surface p-6">
                <h3 className="text-xl font-bold text-navy">Vision</h3>
                <p className="mt-3 leading-7 text-muted">
                  Become a trusted logistics partner for businesses across
                  Indonesia through structured service and professional support.
                </p>
              </article>
            </div>
          </div>
          <img
            src={images.packages}
            alt="Warehouse packages prepared for business cargo delivery"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Values"
            title="Values that shape every shipment"
            description="The brand is built around practical logistics behavior: clear communication, careful handling, and dependable execution."
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article
                key={value}
                className="rounded-lg border border-border bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-accent">
                  <Icon name="CheckCircle2" className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy">{value}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Experience"
            title="Company capability at a glance"
            description="A credibility snapshot for visitors evaluating TransNusa as a business logistics partner."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Trust"
            title="Why businesses trust TransNusa"
            description="The site presents a professional handling process, prepared fleet options, and a service structure suitable for recurring business shipments."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <article key={item.title} className="card-surface p-6">
                <Icon name={item.icon} className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
