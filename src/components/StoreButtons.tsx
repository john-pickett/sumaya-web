'use client';

import { useSyncExternalStore } from 'react';

import { STORES, type Store } from '@/config/links';

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" className="h-7 w-7 fill-current" aria-hidden>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function PlayLogo() {
  return (
    <svg viewBox="0 0 512 512" className="h-6 w-6" aria-hidden>
      <path fill="#4285F4" d="M48 32l232 224L48 480c-10-5-16-15-16-28V60c0-13 6-23 16-28z" />
      <path fill="#FBBC04" d="M362 174l-82 82 82 82 94-53c27-15 27-43 0-58z" />
      <path fill="#EA4335" d="M280 256L48 480c8 4 18 4 28-1l286-141z" />
      <path fill="#34A853" d="M48 32c8-4 18-4 28 1l286 141-82 82z" />
    </svg>
  );
}

const COPY: Record<Store, { small: string; logo: () => React.ReactNode }> = {
  apple: { small: 'Download on the', logo: AppleLogo },
  google: { small: 'Get it on', logo: PlayLogo },
};

function detectStore(): Store | null {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'google';
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'apple';
  return null;
}

const noop = () => () => {};

// the visitor's own store goes first; on desktop both show in the default order
export function usePreferredStore(): Store | null {
  return useSyncExternalStore(noop, detectStore, () => null);
}

export function StoreButton({ store, location, large = false }: { store: Store; location: string; large?: boolean }) {
  const { small, logo: Logo } = COPY[store];
  return (
    <a
      href={STORES[store].url}
      target="_blank"
      rel="noopener"
      data-location={location}
      className={`inline-flex items-center rounded-xl border shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
        large
          ? 'h-18 w-full justify-center gap-4 border-white bg-white px-6 text-black sm:w-auto'
          : 'h-14 gap-2.5 border-white/25 bg-black px-3 text-white sm:min-w-44 sm:gap-3 sm:px-5'
      }`}
    >
      <Logo />
      <span className="flex flex-col leading-none">
        <span className={`font-semibold opacity-80 ${large ? 'text-sm' : 'text-[11px]'}`}>{small}</span>
        <span className={`font-black tracking-tight whitespace-nowrap ${large ? 'text-2xl' : 'text-lg sm:text-xl'}`}>{STORES[store].label}</span>
      </span>
    </a>
  );
}

export function StoreButtons({
  location,
  large = false,
  className = '',
}: {
  location: string;
  large?: boolean;
  className?: string;
}) {
  const preferred = usePreferredStore();
  const order: Store[] = preferred === 'google' ? ['google', 'apple'] : ['apple', 'google'];
  return (
    <div className={`flex flex-wrap gap-2.5 sm:gap-3 ${className}`}>
      {order.map((s) => (
        <StoreButton key={s} store={s} location={location} large={large} />
      ))}
    </div>
  );
}
