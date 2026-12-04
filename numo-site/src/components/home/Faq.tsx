import { FAQ_ITEMS, type FaqItem } from "@/data/faq";

export type { FaqItem };

export function Faq({ items = FAQ_ITEMS }: { items?: FaqItem[] }) {
  // No questions: no section. The layout hides the nav's FAQ link to match.
  if (items.length === 0) return null;

  return (
    <section id="faq" className="section-anchor section-y bg-paper">
      <div className="shell grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <h2 className="text-h2 text-navy">Frequently asked questions</h2>

        <div className="border-t border-line">
          {/* The position is part of the key, so an id used twice by mistake
              still draws both questions. */}
          {/* An answer opens and closes by its height (`.faq-item` in globals.css). */}
          {items.map((faq, i) => (
            <details key={`${i}-${faq.id}`} name="faq" className="faq-item group border-b border-line">
              {/* The toggle sits level with the question's first line, so a long
                  question does not leave it floating halfway down. A one-line
                  question is centred on the 36px toggle as before: its padding and
                  the toggle's box both follow the line height, which keeps them
                  level with enlarged text too. The toggle is drawn in px, an icon
                  rather than text, so enlarged text leaves the question the room.
                  The plus turns into a minus on the same 200ms as its ring fills,
                  on the curve for a shape that changes in place, as the menu
                  icon does. An open toggle keeps its mint under the pointer: the
                  hover's ink would draw the minus ink on ink, and it vanished
                  while the pointer was still on the row just opened. */}
              <summary className="group/summary flex w-full cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="text-lead py-[max(0px,calc((36px-1lh)/2))] font-medium text-navy">
                  {faq.q}
                </h3>
                <span aria-hidden="true" className="text-lead flex h-[max(1lh,36px)] shrink-0 items-center">
                  <span className="relative flex h-[36px] w-[36px] items-center justify-center rounded-full border border-line-strong bg-surface text-navy/70 transition-colors duration-200 group-hover/summary:border-navy group-hover/summary:text-navy group-open:border-navy group-open:bg-navy group-open:text-mint group-open:group-hover/summary:text-mint">
                    <span className="relative block h-[14px] w-[14px]">
                      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                      <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 ease-[var(--ease-in-out)] group-open:rotate-90" />
                    </span>
                  </span>
                </span>
              </summary>
              <p className="max-w-[36rem] pb-6 text-navy/70 [text-wrap:pretty]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
