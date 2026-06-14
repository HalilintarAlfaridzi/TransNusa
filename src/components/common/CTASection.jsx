import { Button } from "./Button";
import { Icon } from "./Icon";
import { createWhatsAppLink } from "../../utils/whatsapp";
import { images } from "../../data/siteData";

export function CTASection({
  title = "Need a trusted logistics partner for your business?",
  description = "Talk with our team and get the right logistics solution for your cargo, warehouse, or distribution needs.",
  primaryLabel = "Request a Quote",
  primaryHref = "/contact#quote",
  secondaryLabel = "Chat on WhatsApp",
  secondaryMessage = "Hello TransNusa Logistics, I want to request a logistics quote.",
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={images.truck}
        alt="Logistics truck prepared for business cargo delivery"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-navy/80" />
      <div className="container-shell relative py-16 md:py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-slate-200 md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={primaryHref} variant="orange">
              {primaryLabel}
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
            <Button
              href={createWhatsAppLink(secondaryMessage)}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              className="border-white/30 bg-white text-navy hover:border-white hover:text-primary"
            >
              <Icon name="MessageCircle" className="h-4 w-4" />
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
