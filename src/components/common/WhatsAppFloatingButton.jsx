import { createWhatsAppLink } from "../../utils/whatsapp";
import { Icon } from "./Icon";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={createWhatsAppLink(
        "Hello TransNusa Logistics, I want to ask about logistics services."
      )}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition hover:bg-orange-600"
      aria-label="Chat with TransNusa Logistics on WhatsApp"
    >
      <Icon name="MessageCircle" className="h-6 w-6" />
    </a>
  );
}
