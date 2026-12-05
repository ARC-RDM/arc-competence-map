const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix catalog-rooted URLs with the configured Astro deployment path. */
export function sitePath(href: string): string {
  return href.startsWith('/') && !href.startsWith('//') ? base + href : href;
}
