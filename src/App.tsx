import { Check, Clock, ShieldCheck, X } from 'lucide-react';
import { FaqAccordion } from './components/FaqAccordion';
import { ImageWithFallback } from './components/ImageWithFallback';
import { PhaseSelector } from './components/PhaseSelector';
import { PurchasePushToast } from './components/PurchasePushToast';
import { StickyOfferBar } from './components/StickyOfferBar';
import { TopBar } from './components/TopBar';
import {
  BONUSES,
  CHECKOUT_URL,
  FOR_WHOM,
  HOW_IT_WORKS_STEPS,
  IMAGES,
  NOT_FOR_WHOM,
  PAIN_POINTS,
  PHASES,
} from './data/lerBrincandoData';
import { useOfferCountdown } from './hooks/useOfferCountdown';

const PAIN_NUMBER_STYLES = [
  'bg-[var(--coral-soft)] text-[var(--coral)]',
  'bg-[var(--sky-soft)] text-[var(--sky)]',
  'bg-[var(--amber-soft)] text-[var(--amber-ink)]',
  'bg-[var(--violet-soft)] text-[var(--violet)]',
  'bg-[var(--green-soft)] text-[var(--green)]',
];

const STEP_CIRCLE_STYLES = [
  'bg-[var(--sky)] text-white',
  'bg-[var(--coral)] text-white',
  'bg-[var(--green)] text-white',
];

const PHASE_CARD_STYLES = [
  {
    card: 'bg-[var(--amber-soft)]/55 border-[#F7DC79]',
    kicker: 'text-[var(--amber-ink)]',
  },
  {
    card: 'bg-[var(--sky-soft)]/65 border-[#BDE0FF]',
    kicker: 'text-[var(--sky)]',
  },
  {
    card: 'bg-[var(--violet-soft)]/65 border-[#D8C9FA]',
    kicker: 'text-[var(--violet)]',
  },
];

export default function App() {
  const { formatted: countdown } = useOfferCountdown();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <TopBar />

      <main className="flex-1">
        {/* HERO */}
        <section className="pt-8 pb-10 lg:pt-14 lg:pb-14 bg-[linear-gradient(180deg,#FFFDF5_0%,#F2FAFF_100%)]">
          <div className="max-w-[1120px] mx-auto px-5">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-[13px] font-extrabold tracking-[0.06em] uppercase text-[var(--coral)]">
                  Para filhos de 4 a 7 anos <span aria-hidden="true">·</span> 15 min por dia
                </p>

                <h1 className="mt-3 text-[clamp(2.1rem,3.8vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
                  Ajude seu filho a aprender a ler e escrever{' '}
                  <span className="bg-[linear-gradient(transparent_58%,var(--amber)_58%)] px-1 rounded-xs">
                    brincando
                  </span>{' '}
                  — 15 minutos por dia, sem briga e sem excesso de tela.
                </h1>

                <p className="mt-4 text-[17px] sm:text-[18px] leading-[1.6] text-[var(--muted)] font-medium max-w-xl">
                  120 atividades prontas para imprimir, organizadas por idade, + um guia simples
                  para você saber exatamente o que fazer — mesmo que você não seja professora e não
                  tenha tempo.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                  <a
                    href={CHECKOUT_URL}
                    className="inline-flex items-center justify-center min-h-[54px] px-7 py-3.5 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-[15px] sm:text-base font-extrabold tracking-tight shadow-[0_8px_22px_rgba(22,138,78,0.26)] transition-transform duration-150 hover:-translate-y-0.5 text-center"
                  >
                    QUERO AJUDAR MEU FILHO A APRENDER — R$ 29,90
                  </a>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-[var(--muted)]">
                  <span>Acesso imediato. Baixe, imprima e comece hoje.</span>
                  <span className="inline-flex items-center gap-1.5 font-extrabold text-[var(--coral)] tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Oferta termina em {countdown}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="w-full rounded-3xl overflow-hidden border-2 border-white bg-white shadow-[0_14px_34px_rgba(30,117,201,0.12)]">
                  <ImageWithFallback
                    src={IMAGES.hero.src}
                    alt={IMAGES.hero.alt}
                    aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Colorful Trust strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-[#BDE0FF] bg-[var(--sky-soft)] px-5 py-4 flex items-center justify-between sm:block">
                <strong className="font-display text-lg font-extrabold text-[var(--sky)] tabular-nums">
                  120 atividades
                </strong>
                <span className="sm:block text-sm font-semibold text-[var(--ink)]/80">
                  prontas para imprimir
                </span>
              </div>
              <div className="rounded-2xl border border-[#F7DC79] bg-[var(--amber-soft)] px-5 py-4 flex items-center justify-between sm:block">
                <strong className="font-display text-lg font-extrabold text-[var(--amber-ink)] tabular-nums">
                  R$ 29,90
                </strong>
                <span className="sm:block text-sm font-semibold text-[var(--ink)]/80">
                  pagamento único
                </span>
              </div>
              <div className="rounded-2xl border border-[#B5E8C9] bg-[var(--green-soft)] px-5 py-4 flex items-center justify-between sm:block">
                <strong className="font-display text-lg font-extrabold text-[var(--green)] tabular-nums">
                  7 dias
                </strong>
                <span className="sm:block text-sm font-semibold text-[var(--ink)]/80">
                  de garantia
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* DOR / IDENTIFICAÇÃO */}
        <section className="py-10 lg:py-14 border-t border-[var(--line)] bg-[var(--bg-warm)]/65">
          <div className="max-w-[920px] mx-auto px-5">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[var(--coral)]">
              Rotina em casa
            </p>
            <h2 className="mt-2 text-[26px] sm:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em]">
              Você reconhece isso?
            </h2>

            <ul className="mt-6 grid gap-3">
              {PAIN_POINTS.map((pain, index) => (
                <li
                  key={pain}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(31,45,39,0.03)]"
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display text-sm font-extrabold grid place-items-center tabular-nums shrink-0 ${
                      PAIN_NUMBER_STYLES[index % PAIN_NUMBER_STYLES.length]
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[16px] font-semibold text-[var(--ink)] leading-snug">
                    {pain}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-[#B5E8C9] bg-[var(--green-soft)] p-6 space-y-2">
              <p className="text-[17px] font-extrabold text-[var(--ink)]">
                Não é falta de amor. Não é falta de vontade. É falta de um caminho pronto.
              </p>
              <p className="text-[16px] font-medium text-[var(--ink)]/90">
                Você não precisa ser professora. Você só precisa de material certo, na ordem certa,
                e de 15 minutos por dia.
              </p>
            </div>
          </div>
        </section>

        {/* SOLUÇÃO / COMO FUNCIONA */}
        <section id="como-funciona" className="py-12 lg:py-16 border-t border-[var(--line)] bg-white">
          <div className="max-w-[1120px] mx-auto px-5">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[var(--sky)]">
                  A solução
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.15] tracking-[-0.02em]">
                  O Ler Brincando
                </h2>
                <p className="text-[17px] leading-relaxed text-[var(--muted)] font-medium">
                  O Ler Brincando é um pack de atividades imprimíveis criado para mães que querem
                  ajudar o filho em casa, sem complicar.
                </p>
                <p className="text-[17px] leading-relaxed text-[var(--muted)] font-medium">
                  Não é um curso longo. Não é um aplicativo que prende a criança na tela.
                </p>
                <p className="text-[17px] leading-relaxed text-[var(--ink)] font-bold">
                  É papel, lápis de cor e brincadeira. Do jeito que criança aprende de verdade.
                </p>
                <p className="text-[17px] leading-relaxed text-[var(--muted)] font-medium">
                  Você imprime hoje, senta com ele por 15 minutos, e já começa.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden border border-[var(--line)] bg-white shadow-[0_12px_30px_rgba(31,45,39,0.08)]">
                  <ImageWithFallback
                    src={IMAGES.packOverview.src}
                    alt={IMAGES.packOverview.alt}
                    aspectClassName="aspect-[3/2]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                Funciona em 3 passos:
              </h3>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {HOW_IT_WORKS_STEPS.map((step, index) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-6 flex flex-col gap-3"
                  >
                    <div
                      className={`w-11 h-11 rounded-full font-display font-extrabold text-sm grid place-items-center tabular-nums shadow-xs ${
                        STEP_CIRCLE_STYLES[index % STEP_CIRCLE_STYLES.length]
                      }`}
                    >
                      {step.number}
                    </div>
                    <h4 className="font-display text-lg font-extrabold text-[var(--ink)] leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-[15px] text-[var(--muted)] font-medium leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <PhaseSelector />

            <div className="mt-8 text-center">
              <a
                href={CHECKOUT_URL}
                className="inline-flex items-center justify-center w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white font-extrabold text-base shadow-[0_8px_22px_rgba(22,138,78,0.22)] transition-colors"
              >
                QUERO COMEÇAR HOJE — R$ 29,90
              </a>
              <p className="mt-2.5 text-[13px] font-semibold text-[var(--muted)]">
                Acesso imediato após a confirmação do pagamento.
              </p>
            </div>
          </div>
        </section>

        {/* O QUE VOCÊ RECEBE (3 FASES + GUIA + BÔNUS) */}
        <section
          id="fases"
          className="py-12 lg:py-16 border-t border-[var(--line)] bg-[var(--bg-soft)]"
        >
          <div className="max-w-[1120px] mx-auto px-5">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[var(--violet)]">
              O que você recebe
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold leading-[1.15] tracking-[-0.02em]">
              120 atividades imprimíveis — R$ 29,90 por tudo
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {PHASES.map((phase, index) => {
                const style = PHASE_CARD_STYLES[index % PHASE_CARD_STYLES.length];
                return (
                  <article
                    key={phase.id}
                    id={phase.id}
                    className={`rounded-3xl border overflow-hidden flex flex-col bg-white shadow-[0_6px_20px_rgba(31,45,39,0.04)] ${style.card}`}
                  >
                    <div className="border-b border-[var(--line)] bg-white">
                      <ImageWithFallback
                        src={phase.image.src}
                        alt={phase.image.alt}
                        aspectClassName="aspect-[3/2]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <p
                        className={`text-xs font-extrabold tracking-[0.08em] uppercase ${style.kicker}`}
                      >
                        {phase.kicker}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-extrabold text-[var(--ink)] leading-snug">
                        {phase.title} — {phase.countLabel}
                      </h3>
                      <p className="mt-2.5 text-[15px] text-[var(--muted)] font-medium leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Guia + Bônus Bento */}
            <div className="mt-6 grid gap-5 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 rounded-3xl border border-[#B5E8C9] bg-[var(--green-soft)] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[var(--green)]">
                    Incluso no material
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-[var(--ink)]">
                    + Guia para os Pais — 18 páginas
                  </h3>
                  <p className="mt-3 text-[16px] text-[var(--ink)]/85 font-medium leading-relaxed">
                    A rotina de 15 minutos, o plano de 4 semanas, como lidar com erro e frustração,
                    e como reduzir a tela sem briga.
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#B5E8C9] text-sm font-extrabold text-[var(--green)]">
                  Tudo em PDF. Imprima quantas vezes quiser.
                </p>
              </div>

              <div className="lg:col-span-7 rounded-3xl border border-[#FFD1C2] bg-[var(--coral-soft)] overflow-hidden grid sm:grid-cols-2">
                <div className="border-b sm:border-b-0 sm:border-r border-[#FFD1C2] bg-white">
                  <ImageWithFallback
                    src={IMAGES.bonus.src}
                    alt={IMAGES.bonus.alt}
                    aspectClassName="aspect-[3/2] sm:aspect-auto sm:h-full"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">
                    + 5 bônus inclusos:
                  </h3>
                  <ul className="mt-4 grid gap-2.5">
                    {BONUSES.map((bonus) => (
                      <li key={bonus} className="flex items-start gap-2.5 text-[15px] font-semibold">
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--coral)] text-white grid place-items-center shrink-0">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{bonus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PARA QUEM É / NÃO É */}
        <section className="py-12 lg:py-16 border-t border-[var(--line)] bg-white">
          <div className="max-w-[1000px] mx-auto px-5">
            <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-center">
              Para quem é / Para quem não é
            </h2>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-[#B5E8C9] bg-[var(--green-soft)]/70 p-6 sm:p-7">
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">
                  É para você se:
                </h3>
                <ul className="mt-4 grid gap-3">
                  {FOR_WHOM.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] font-semibold">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--green)] text-white grid place-items-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#F5C6C0] bg-[var(--red-soft)] p-6 sm:p-7">
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">
                  Não é para você se:
                </h3>
                <ul className="mt-4 grid gap-3">
                  {NOT_FOR_WHOM.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] font-semibold">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--red-ink)] text-white grid place-items-center shrink-0">
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PREÇO + GARANTIA */}
        <section
          id="garantia"
          className="py-12 lg:py-16 border-t border-[var(--line)] bg-[var(--bg-warm)]/65"
        >
          <div className="max-w-[820px] mx-auto px-5 space-y-5">
            <div className="rounded-3xl bg-[linear-gradient(135deg,#13834B_0%,#199880_100%)] text-white p-7 sm:p-10 text-center shadow-[0_14px_34px_rgba(19,131,75,0.22)]">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-[#FFE57F] tabular-nums mb-3">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Oferta por tempo limitado · encerra em {countdown}</span>
              </div>

              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#FFE57F]">
                Pagamento único <span aria-hidden="true">·</span> Sem mensalidade
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Tudo isso por
              </h2>
              <div className="mt-2 font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums text-white">
                R$ 29,90
              </div>
              <p className="mt-3 text-[16px] text-white/95 font-medium max-w-md mx-auto leading-relaxed">
                Pagamento único. Sem mensalidade. Menos que um lanche no fim de semana. E você usa
                por meses, com 1 ou mais filhos.
              </p>
              <div className="mt-6">
                <a
                  href={CHECKOUT_URL}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-full bg-[var(--amber)] hover:brightness-105 text-[#1A261E] font-extrabold text-base shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all"
                >
                  QUERO COMEÇAR HOJE — R$ 29,90
                </a>
              </div>
              <p className="mt-3 text-[13px] font-semibold text-white/85">
                Acesso imediato após a confirmação do pagamento.
              </p>
            </div>

            <div className="rounded-3xl border-2 border-dashed border-[#69C791] bg-white p-6 sm:p-7 flex flex-col sm:flex-row gap-4 items-start shadow-[0_4px_16px_rgba(31,45,39,0.04)]">
              <div className="w-12 h-12 rounded-2xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">
                  Garantia de 7 dias — Risco zero.
                </h3>
                <p className="text-[15px] text-[var(--muted)] font-medium leading-relaxed">
                  Você tem 7 dias para baixar, imprimir e testar com seu filho.
                </p>
                <p className="text-[15px] text-[var(--muted)] font-medium leading-relaxed">
                  Se não for para você, é só pedir o reembolso dentro do prazo de 7 dias, conforme o
                  Código de Defesa do Consumidor. Simples assim.
                </p>
                <p className="text-[15px] font-extrabold text-[var(--ink)]">
                  Você não perde nada por tentar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-12 lg:py-16 border-t border-[var(--line)] bg-[var(--bg-soft)]">
          <div className="max-w-[820px] mx-auto px-5">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[var(--sky)]">
              Perguntas frequentes
            </p>
            <h2 className="mt-2 text-[28px] sm:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em]">
              FAQ
            </h2>

            <FaqAccordion />
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-10 pb-14 border-t border-[var(--line)] bg-white">
          <div className="max-w-[820px] mx-auto px-5">
            <div className="rounded-3xl border border-[#F7DC79] bg-[linear-gradient(135deg,#FFF8DC_0%,#EAF9F0_100%)] p-7 sm:p-10 text-center">
              <h2 className="font-display text-[26px] sm:text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em]">
                Seu filho não precisa de mais tela. Precisa de 15 minutos com você.
              </h2>
              <p className="mt-3 text-[17px] text-[var(--muted)] font-medium">
                Baixe hoje, imprima a primeira atividade, e faça a primeira brincadeira ainda hoje.
              </p>
              <div className="mt-6">
                <a
                  href={CHECKOUT_URL}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white font-extrabold text-base shadow-[0_8px_20px_rgba(22,138,78,0.22)] transition-colors"
                >
                  QUERO O LER BRINCANDO — R$ 29,90
                </a>
              </div>
              <p className="mt-3 text-[13px] font-semibold text-[var(--muted)] italic">
                7 dias de garantia. Acesso imediato.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--bg)] py-8 pb-24 text-center text-[13px] font-semibold text-[var(--muted)]">
        <div className="max-w-[1120px] mx-auto px-5 space-y-1">
          <p>Ler Brincando — Alfabetização Infantil para Mães</p>
          <p>Produto digital em PDF · Pagamento único de R$ 29,90 · Garantia de 7 dias</p>
        </div>
      </footer>

      <PurchasePushToast />
      <StickyOfferBar countdown={countdown} />
    </div>
  );
}
