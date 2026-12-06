import { ArrowRight, Clock } from 'lucide-react';
import { CHECKOUT_URL } from '../data/lerBrincandoData';

interface StickyOfferBarProps {
  countdown: string;
}

export function StickyOfferBar({ countdown }: StickyOfferBarProps) {
  return (
    <div
      aria-label="Oferta Ler Brincando"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#F7DC79] bg-white/95 backdrop-blur-md shadow-[0_-6px_24px_rgba(31,45,39,0.08)]"
    >
      <div className="max-w-[1120px] mx-auto px-4 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <div className="leading-tight shrink-0">
            <b className="block font-display text-base sm:text-lg font-extrabold text-[var(--ink)] tabular-nums">
              R$ 29,90
            </b>
            <span className="block text-[11px] sm:text-xs font-semibold text-[var(--muted)]">
              pagamento único
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-[var(--amber-soft)] border border-[#F7DC79] px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-[var(--amber-ink)] whitespace-nowrap shrink-0">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Oferta por tempo limitado:</span>
            <span className="tabular-nums">{countdown}</span>
          </div>
        </div>

        <a
          href={CHECKOUT_URL}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 sm:px-6 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-xs sm:text-sm font-extrabold shadow-[0_4px_14px_rgba(22,138,78,0.24)] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Garantir oferta</span>
          <ArrowRight className="w-4 h-4 hidden sm:inline" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
