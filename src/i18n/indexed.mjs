/**
 * Staged indexing of the translations.
 *
 * Only the languages listed here are offered to Google: they appear in the sitemap, in every hreflang
 * alternate list and carry `index, follow`. Every other language keeps its live pages (the language switcher
 * still reaches them) but is `noindex, follow` and left out of the sitemap and hreflang.
 *
 * To promote a language: have a native reader approve its pages, then add its code here (for example
 * ['en', 'hi']). Nothing else changes; rebuild and deploy. Canonicals stay self-referencing throughout.
 * Plain .mjs so astro.config.mjs can import it too.
 */
// te, ta, kn, mr and bn promoted 15 Nov 2026 after the owner confirmed the translations.
export const INDEXED_LANGS = ['en', 'hi', 'te', 'ta', 'kn', 'mr', 'bn'];

/**
 * Hub pages that are thin outside English (19 Nov 2026, AdSense readiness): the translated guides index,
 * features index and pricing page are mostly card labels, 177 to 264 words. In every language except English
 * they are `noindex, follow`, left out of the sitemap and out of every hreflang list (the English page then
 * lists only itself and x-default). They stay live and linked. Remove a path here once its translations carry
 * enough text of their own (written by a person, not machine-translated).
 */
export const THIN_HUBS = ['/guides/', '/features/', '/pricing/'];
/** True for a thin hub in a non-English language. `path` is the page path without its language prefix. */
export const isThinHub = (code, path) => code !== 'en' && THIN_HUBS.includes(path);

/**
 * Core-update recovery (owner, 23 Dec 2026). After the November 2026 Google core update 65 of 192 sitemap pages were indexed.
 * Until the site recovers, some pages are hidden from GOOGLE ONLY: they stay live, linked and open to Bing (which the AI
 * assistants rely on), but carry <meta name="googlebot" content="noindex, follow"> and are left out of the sitemap and hreflang.
 *  - GOOGLE_HELD_LANGS: te, ta, kn, mr and bn were opened to search together on 15 Nov, five days before the drop, and are mostly
 *    without impressions. GOOGLE_KEPT_PATHS are the two translated pages that earned impressions.
 *  - GOOGLE_HELD_GUIDES: guides that repeat a stronger guide (to be merged into it) or repeat the product pages, in every language.
 *  - GUIDES_PAUSED_AFTER: no guide with a later publish date goes live (the queue kept adding 7 URLs at a time). Set to null to resume.
 * To undo: empty the lists.
 */
export const GOOGLE_HELD_LANGS = ['te', 'ta', 'kn', 'mr', 'bn'];
export const GOOGLE_KEPT_PATHS = ['/ta/guides/calories-in-indian-food/', '/mr/guides/calories-in-indian-food/'];
export const GOOGLE_HELD_GUIDES = [
  'gym-attendance-app', 'gym-check-in-qr-code', 'gym-software-for-small-gyms', '7-day-gym-workout-plan',
  'high-protein-indian-vegetarian-diet-for-gym', 'gym-diet-plan-in-hindi', 'best-gym-app-in-your-language',
];
/** True when Google is told not to index this page. `path` is the page path without its language prefix. */
export const isGoogleHeld = (code, path) => {
  if (GOOGLE_KEPT_PATHS.includes(code === 'en' ? path : `/${code}${path}`)) return false;
  if (GOOGLE_HELD_LANGS.includes(code)) return true;
  const m = /^\/guides\/([^/]+)\/$/.exec(path);
  return !!m && GOOGLE_HELD_GUIDES.includes(m[1]);
};
export const GUIDES_PAUSED_AFTER = '2026-12-23';
