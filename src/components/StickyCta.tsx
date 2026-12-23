'use client';

import { useEffect, useState } from 'react';

import { usePreferredStore } from '@/components/StoreButtons';
import { STORES } from '@/config/links';

// On phones, once the hero's buttons scroll away, keep one tap to the visitor's own store in reach.
export function StickyCta() {
  const store = usePreferredStore();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!store) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href={STORES[store].url}
        target="_blank"
        rel="noopener"
        data-location="sticky"
        className="flex items-center justify-center rounded-full bg-sun py-3 text-lg font-extrabold text-ink"
      >
        Get Sumaya free on {store === 'apple' ? 'the App Store' : 'Google Play'}
      </a>
    </div>
  );
}
