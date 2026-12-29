import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/projectData';
import { SectionHeading } from './SectionHeading';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-cream py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Good To Know"
          title="Frequently Asked Questions"
          description="Answers to common questions about this residential plot preview in Aliganj, Lucknow. Placeholder information will be updated as project details are finalized."
          align="center"
          titleId="faq-heading"
        />

        <div className="mt-12 divide-y divide-sand border-y border-sand sm:mt-14">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="group">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-gold"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="hidden font-serif text-sm font-medium text-gold sm:inline">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-[1.35rem] font-medium leading-snug text-forest sm:text-[1.5rem]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-forest bg-forest text-cream'
                          : 'border-sand bg-ivory text-forest group-hover:border-gold'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="pb-6 pr-4 text-[15px] leading-[1.75] text-slate-muted sm:pl-9 sm:pr-12">
                      {item.answer}
                    </p>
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
