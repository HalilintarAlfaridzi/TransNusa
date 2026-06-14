import { Link } from "react-router-dom";
import { navigationLinks, servicesData } from "../../data/siteData";
import { createWhatsAppLink } from "../../utils/whatsapp";
import { Icon } from "../common/Icon";

export function Footer() {
  const serviceLinks = servicesData.slice(0, 6);

  return (
    <footer className="bg-navy text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-navy">
              <Icon name="Truck" className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-bold">TransNusa Logistics</span>
              <span className="text-sm text-slate-300">Indonesia cargo partner</span>
            </span>
          </Link>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            Professional cargo, freight, trucking, warehousing, and distribution
            solutions for businesses across Indonesia.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { name: "Facebook", href: "https://www.facebook.com" },
              { name: "Instagram", href: "https://www.instagram.com" },
              { name: "Linkedin", href: "https://www.linkedin.com" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-200 hover:border-accent hover:text-accent"
                aria-label={`${social.name} profile`}
              >
                <Icon name={social.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {navigationLinks.map((link) => (
              <li key={link.path}>
                <Link className="hover:text-white" to={link.path}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {serviceLinks.map((service) => (
              <li key={service.id}>
                <Link className="hover:text-white" to="/services">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            <li className="flex gap-3">
              <Icon name="Phone" className="mt-0.5 h-4 w-4 text-accent" />
              <a className="hover:text-white" href="tel:+622155501987">
                +62 21 5550 1987
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="MessageCircle" className="mt-0.5 h-4 w-4 text-accent" />
              <a
                className="hover:text-white"
                href={createWhatsAppLink(
                  "Hello TransNusa Logistics, I want to request a logistics quote."
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Consultation
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="Mail" className="mt-0.5 h-4 w-4 text-accent" />
              <a
                className="hover:text-white"
                href="mailto:hello@transnusalogistics.co.id"
              >
                hello@transnusalogistics.co.id
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="MapPinned" className="mt-0.5 h-4 w-4 text-accent" />
              <span>Jl. Gatot Subroto No. 88, Jakarta Selatan</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 TransNusa Logistics. All rights reserved.</p>
          <p>Professional logistics company profile.</p>
        </div>
      </div>
    </footer>
  );
}
