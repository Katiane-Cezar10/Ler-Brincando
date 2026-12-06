import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { RECENT_BUYERS } from '../data/lerBrincandoData';

const PUSH_INTERVAL_MS = 15_000;
const VISIBLE_DURATION_MS = 5_500;

export function PurchasePushToast() {
  const [buyerIndex, setBuyerIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (muted) return;

    let hideTimeout: number | undefined;

    const triggerPush = () => {
      setBuyerIndex((prev) => (prev + 1) % RECENT_BUYERS.length);
      setVisible(true);
      window.clearTimeout(hideTimeout);
      hideTimeout = window.setTimeout(() => {
        setVisible(false);
      }, VISIBLE_DURATION_MS);
    };

    const interval = window.setInterval(triggerPush, PUSH_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(hideTimeout);
    };
  }, [muted]);

  if (muted || !visible) {
    return null;
  }

  const buyer = RECENT_BUYERS[buyerIndex];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-5 sm:max-w-sm z-40 rounded-2xl border border-[#B5E8C9] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(22,138,78,0.16)] flex items-center gap-3 transition-all duration-200"
    >
      <div className="w-10 h-10 rounded-xl bg-[var(--green-soft)] text-[var(--green)] grid place-items-center shrink-0">
        <ShoppingBag className="w-5 h-5" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1 leading-snug">
        <p className="text-sm font-extrabold text-[var(--ink)] truncate">
          {buyer.name} · {buyer.state}
        </p>
        <p className="text-xs font-semibold text-[var(--muted)]">
          Acabou de comprar o Ler Brincando
        </p>
      </div>

      <button
        type="button"
        onClick={() => setMuted(true)}
        aria-label="Fechar aviso de compra"
        className="w-8 h-8 rounded-full text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-soft)] grid place-items-center shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
