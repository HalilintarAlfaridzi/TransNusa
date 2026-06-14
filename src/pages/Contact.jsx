import { QuoteForm } from "../components/forms/QuoteForm";
import { Button } from "../components/common/Button";
import { Icon } from "../components/common/Icon";
import { PageHero } from "../components/common/PageHero";
import { SectionHeader } from "../components/common/SectionHeader";
import { createWhatsAppLink } from "../utils/whatsapp";

const contactItems = [
  {
    label: "Phone",
    value: "+62 21 5550 1987",
    href: "tel:+622155501987",
    icon: "Phone",
  },
  {
    label: "WhatsApp",
    value: "+62 812 3456 7890",
    href: createWhatsAppLink(
      "Hello TransNusa Logistics, I want to request a logistics quote."
    ),
    icon: "MessageCircle",
  },
  {
    label: "Email",
    value: "hello@transnusalogistics.co.id",
    href: "mailto:hello@transnusalogistics.co.id",
    icon: "Mail",
  },
  {
    label: "Operating Hours",
    value: "Mon-Sat, 08:00-18:00",
    href: null,
    icon: "Clock",
  },
];

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact TransNusa Logistics"
        description="Get in touch with our team for logistics consultation, route coverage, service matching, and quote requests."
      >
        <Button
          href={createWhatsAppLink(
            "Hello TransNusa Logistics, I want to request a logistics quote."
          )}
          target="_blank"
          rel="noreferrer"
          variant="orange"
        >
          <Icon name="MessageCircle" className="h-4 w-4" />
          Chat on WhatsApp
        </Button>
      </PageHero>

      <section className="section-padding bg-white">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Contact Information"
            title="Reach the logistics team"
            description="Use phone, WhatsApp, email, or the quote request form to share shipment details with the team."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((item) => {
              const content = (
                <article className="card-surface card-hover h-full p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-primary">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-navy">{item.label}</h3>
                  <p className="mt-2 break-words text-sm leading-6 text-muted">
                    {item.value}
                  </p>
                </article>
              );

              if (!item.href) return <div key={item.label}>{content}</div>;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("https") ? "_blank" : undefined}
                  rel={item.href.startsWith("https") ? "noreferrer" : undefined}
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Quote Request"
              title="Request a logistics quote"
              description="Submit shipment details in this frontend-only demo form. Validation and success states run locally in the browser."
            />
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>
          <aside className="space-y-6">
            <div className="overflow-hidden rounded-lg border border-border bg-white shadow-soft">
              <div className="relative h-72 bg-[linear-gradient(135deg,#dbeafe_0%,#f8fafc_45%,#fed7aa_100%)] p-6">
                <div className="absolute left-8 top-8">
                  <p className="text-sm font-bold uppercase text-accent">
                    Office
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-navy">
                    Jakarta Selatan
                  </h3>
                </div>
                <div className="absolute bottom-8 left-8 right-8 grid gap-3">
                  {["Gatot Subroto", "Cargo Hub", "Distribution Route"].map(
                    (label) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-bold text-navy shadow-sm"
                      >
                        <Icon name="MapPin" className="h-4 w-4 text-primary" />
                        {label}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="card-surface p-6">
              <h3 className="text-xl font-bold text-navy">Response Note</h3>
              <p className="mt-3 leading-7 text-muted">
                This portfolio form validates details locally and displays a
                success message without sending data to a backend or database.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
