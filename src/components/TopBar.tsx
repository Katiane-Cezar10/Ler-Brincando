import { CHECKOUT_URL } from '../data/lerBrincandoData';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-white/95 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-[linear-gradient(90deg,#1EA861_0%,#FFD447_35%,#3898EC_70%,#FF7854_100%)]"
      />
      <div className="max-w-[1120px] mx-auto px-5 h-14 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-display text-lg font-extrabold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green)] rounded"
        >
          Ler <span className="text-[var(--green)]">Brincando</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[var(--muted)]"
        >
          <a
            href="#como-funciona"
            className="hover:text-[var(--sky)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Como funciona
          </a>
          <a
            href="#fases"
            className="hover:text-[var(--coral)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            O que recebe
          </a>
          <a
            href="#garantia"
            className="hover:text-[var(--green)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Garantia
          </a>
          <a
            href="#faq"
            className="hover:text-[var(--violet)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Dúvidas
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={CHECKOUT_URL}
            className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full bg-[var(--green)] hover:bg-[var(--green-hover)] text-white text-sm font-bold shadow-[0_4px_12px_rgba(22,138,78,0.2)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green)]"
          >
            Quero começar
          </a>
        </div>
      </div>
    </header>
  );
}
