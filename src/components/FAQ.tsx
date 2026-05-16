import * as Accordion from '@radix-ui/react-accordion';
import { FAQ as ITEMS } from '../content/faq';

export function FAQ() {
  return (
    <section id="faq" className="container-x py-20 md:py-28 border-t border-line">
      <div className="grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16 items-start">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="display text-[clamp(2rem,4.5vw,2.75rem)] mt-3">
            What people ask before they start.
          </h2>
        </div>

        <Accordion.Root type="multiple" className="w-full border-t border-line">
          {ITEMS.map((item, i) => (
            <Accordion.Item key={i} value={`q-${i}`} className="border-b border-line">
              <Accordion.Header asChild>
                <h3>
                  <Accordion.Trigger className="group w-full text-left py-5 md:py-6 flex items-start justify-between gap-6 transition-colors">
                    <span className="text-[1.05rem] md:text-lg text-ink leading-snug pr-4">
                      {item.q}
                    </span>
                    <svg
                      className="shrink-0 mt-1 w-5 h-5 text-subtle group-hover:text-ink transition-all duration-200 group-data-[state=open]:rotate-180"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M5 7.5l5 5 5-5" />
                    </svg>
                  </Accordion.Trigger>
                </h3>
              </Accordion.Header>
              <Accordion.Content className="accordion-content">
                <p className="prose-body pb-6 pr-10 max-w-prose text-[1rem]">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
