import { tagStoreLink, track, trackPageview } from '@/lib/analytics';

const STORES: Record<string, string> = { 'apps.apple.com': 'apple', 'play.google.com': 'google' };

// Chrome can load a page in the background before anyone has opened it
if ('prerendering' in document && document.prerendering) {
  document.addEventListener('prerenderingchange', () => trackPageview(), { once: true });
} else {
  trackPageview();
}

// Blog posts link to the stores from Markdown, so listen for the whole page instead of on each button.
function onLinkClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  const store = link && STORES[link.hostname];
  if (!store) return;
  tagStoreLink(link);
  const location = link.dataset.location ?? (link.closest('header') ? 'nav' : link.closest('footer') ? 'footer' : link.closest('article') ? 'post' : 'page');
  track('store_click', { store, location });
}
document.addEventListener('click', onLinkClick, true);
document.addEventListener('auxclick', (event) => event.button === 1 && onLinkClick(event), true);

export function onRouterTransitionStart(url: string) {
  trackPageview(url);
}
