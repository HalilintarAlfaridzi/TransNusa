import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { navigationLinks } from "../../data/siteData";
import { createWhatsAppLink } from "../../utils/whatsapp";
import { Button } from "../common/Button";
import { Icon } from "../common/Icon";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    [
      "rounded-full px-3 py-2 text-sm font-semibold transition",
      isActive ? "bg-blue-50 text-primary" : "text-slate-700 hover:text-primary",
    ].join(" ");

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition",
        scrolled ? "shadow-nav" : "border-b border-white/20",
      ].join(" ")}
    >
      <nav
        aria-label="Main navigation"
        className="container-shell flex min-h-20 items-center justify-between gap-4"
      >
        <NavLink
          to="/"
          className="flex items-center gap-3 text-navy"
          onClick={() => setIsOpen(false)}
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white">
            <Icon name="Truck" className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold">TransNusa</span>
            <span className="block text-xs font-semibold text-muted">
              Logistics
            </span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navigationLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={createWhatsAppLink(
              "Hello TransNusa Logistics, I want to request a logistics quote."
            )}
            target="_blank"
            rel="noreferrer"
            variant="outline"
          >
            <Icon name="MessageCircle" className="h-4 w-4" />
            WhatsApp
          </Button>
          <Button href="/contact#quote">
            Get a Quote
            <Icon name="ArrowRight" className="h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-navy lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <Icon name={isOpen ? "X" : "Menu"} className="h-6 w-6" />
        </button>
      </nav>

      <div
        className={[
          "overflow-hidden border-t border-border bg-white transition-all duration-300 lg:hidden",
          isOpen ? "max-h-[520px]" : "max-h-0 border-transparent",
        ].join(" ")}
      >
        <div className="container-shell flex flex-col gap-2 py-4">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Button href="/contact#quote" onClick={() => setIsOpen(false)}>
              Get a Quote
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
            <Button
              href={createWhatsAppLink(
                "Hello TransNusa Logistics, I want to request a logistics quote."
              )}
              target="_blank"
              rel="noreferrer"
              variant="orange"
            >
              <Icon name="MessageCircle" className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
