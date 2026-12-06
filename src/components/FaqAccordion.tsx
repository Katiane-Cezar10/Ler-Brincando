import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/lerBrincandoData';

const FAQ_ICON_STYLES = [
  'bg-[var(--amber-soft)] text-[var(--amber-ink)]',
  'bg-[var(--sky-soft)] text-[var(--sky)]',
  'bg-[var(--green-soft)] text-[var(--green)]',
  'bg-[var(--coral-soft)] text-[var(--coral)]',
  'bg-[var(--violet-soft)] text-[var(--violet)]',
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="grid gap-3 mt-6">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const iconTone = FAQ_ICON_STYLES[idx % FAQ_ICON_STYLES.length];
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-[var(--line)] bg-white overflow-hidden shadow-[0_2px_10px_rgba(31,45,39,0.03)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(idx)}
              className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-[16px] text-[var(--ink)] hover:bg-[var(--bg-warm)]/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--green)]"
            >
              <span>{item.question}</span>
              <span
                className={`shrink-0 w-8 h-8 rounded-full grid place-items-center ${iconTone}`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-0 text-[15px] leading-relaxed text-[var(--muted)] font-medium">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
