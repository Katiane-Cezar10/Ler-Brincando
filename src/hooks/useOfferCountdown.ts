import { useEffect, useState } from 'react';

const STORAGE_KEY = 'ler_brincando_offer_deadline';
const OFFER_DURATION_MS = 15 * 60 * 1000; // 15 minutos

function getOrCreateDeadline(): number {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = Number(saved);
      if (Number.isFinite(parsed) && parsed > Date.now()) {
        return parsed;
      }
    }
    const next = Date.now() + OFFER_DURATION_MS;
    sessionStorage.setItem(STORAGE_KEY, String(next));
    return next;
  } catch {
    return Date.now() + OFFER_DURATION_MS;
  }
}

export function useOfferCountdown() {
  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    const deadline = getOrCreateDeadline();
    return Math.max(0, Math.floor((deadline - Date.now()) / 1000));
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const saved = (() => {
        try {
          return Number(sessionStorage.getItem(STORAGE_KEY));
        } catch {
          return 0;
        }
      })();

      const remaining = Math.floor((saved - Date.now()) / 1000);
      if (remaining <= 0) {
        const renewed = Date.now() + OFFER_DURATION_MS;
        try {
          sessionStorage.setItem(STORAGE_KEY, String(renewed));
        } catch {
          // ignore storage errors
        }
        setSecondsLeft(Math.floor(OFFER_DURATION_MS / 1000));
      } else {
        setSecondsLeft(remaining);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return {
    minutes,
    seconds,
    formatted: `${minutes}:${seconds}`,
  };
}
