import { useState } from "react";
import { faqData } from "../../data/siteData";
import { Icon } from "../common/Icon";
import { SectionHeader } from "../common/SectionHeader";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="FAQ"
          title="Common Questions"
          description="Clear answers about coverage, quote requests, storage, and support."
          align="center"
        />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-border rounded-lg border border-border bg-white">
          {faqData.map((item, index) => {
            const isOpen = index === openIndex;
            const contentId = `faq-content-${index}`;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="font-bold text-navy">{item.question}</span>
                  <Icon
                    name="ChevronDown"
                    className={[
                      "h-5 w-5 shrink-0 text-muted transition",
                      isOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>
                <div
                  id={contentId}
                  className={[
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-muted">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
