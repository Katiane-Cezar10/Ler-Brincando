import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PHASES, type PhaseItem } from '../data/lerBrincandoData';

const PHASE_ACCENTS: Record<
  PhaseItem['id'],
  { bg: string; border: string; text: string; activeTab: string }
> = {
  'fase-1': {
    bg: 'bg-[var(--amber-soft)]',
    border: 'border-[#F7DC79]',
    text: 'text-[var(--amber-ink)]',
    activeTab: 'bg-[var(--amber)] text-[#1F2D27] shadow-sm',
  },
  'fase-2': {
    bg: 'bg-[var(--sky-soft)]',
    border: 'border-[#B9DCFF]',
    text: 'text-[var(--sky)]',
    activeTab: 'bg-[var(--sky)] text-white shadow-sm',
  },
  'fase-3': {
    bg: 'bg-[var(--violet-soft)]',
    border: 'border-[#D7C6FA]',
    text: 'text-[var(--violet)]',
    activeTab: 'bg-[var(--violet)] text-white shadow-sm',
  },
};

export function PhaseSelector() {
  const [selectedId, setSelectedId] = useState<PhaseItem['id']>('fase-1');
  const activePhase = PHASES.find((phase) => phase.id === selectedId) ?? PHASES[0];
  const accent = PHASE_ACCENTS[activePhase.id];

  return (
    <div className="mt-8 rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(31,45,39,0.05)]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[var(--line)]">
        <div>
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[var(--sky)]">
            Simulador de início rápido
          </p>
          <h3 className="font-display text-xl font-bold text-[var(--ink)] mt-1">
            Em qual momento seu filho está hoje?
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Selecione a fase pela idade"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-soft)] border border-[var(--line)] self-start"
        >
          {PHASES.map((phase) => {
            const isSelected = phase.id === selectedId;
            const tabAccent = PHASE_ACCENTS[phase.id].activeTab;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(phase.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--green)] ${
                  isSelected
                    ? tabAccent
                    : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-white/70'
                }`}
              >
                {phase.ageLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`mt-5 rounded-2xl border p-5 grid gap-5 md:grid-cols-[1fr_auto] md:items-center transition-colors ${accent.bg} ${accent.border}`}
      >
        <div className="space-y-2">
          <div className={`text-xs font-extrabold tracking-wide uppercase ${accent.text}`}>
            {activePhase.kicker} · {activePhase.countLabel}
          </div>
          <p className="font-display text-lg font-extrabold text-[var(--ink)]">
            Comece pela {activePhase.title}
          </p>
          <p className="text-[15px] text-[var(--ink)]/85 leading-relaxed font-medium">
            {activePhase.childStage}
          </p>
          <p className="text-sm font-bold text-[var(--ink)] pt-1">
            {activePhase.sampleInstruction}
          </p>
        </div>

        <a
          href={`#${activePhase.id}`}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[var(--line)] bg-white hover:bg-[var(--bg-warm)] text-sm font-extrabold text-[var(--ink)] transition-colors whitespace-nowrap shrink-0"
        >
          Ver esta fase abaixo
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
