export const APP_STORE_URL = "https://apps.apple.com/us/app/sumaya-meditation-timer/id6748861153";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.fiveamsoftware.sumaya&hl=en_US";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://getsumaya.com";

export type Store = "apple" | "google";

export const STORES: Record<Store, { url: string; label: string }> = {
  apple: { url: APP_STORE_URL, label: "App Store" },
  google: { url: PLAY_STORE_URL, label: "Google Play" },
};
