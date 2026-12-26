/**
 * Every page of the website, in one place. The sitemap page, the footer and the XML sitemap for search engines are all
 * made from this list. When you add a page, add it here (the build stops if you forget). When you change what a page
 * says, change its `updated` date. No imports: astro.config.mjs reads this file too.
 */
export interface SitePage {
  path: string;
  label: string;
  about: string;
  /** Day the content last changed, YYYY-MM-DD. */
  updated: string;
  /** False keeps the page out of search results and the XML sitemap. */
  index?: boolean;
  /** Parts of the page worth a link of their own. */
  parts?: [label: string, id: string][];
}
export interface PageGroup { id: 'start' | 'who' | 'help' | 'print'; title: string; pages: SitePage[] }

export const PAGE_GROUPS: PageGroup[] = [
  { id: 'start', title: 'Start here', pages: [
    { path: '/', label: 'Home', about: 'The whole idea, from your kitchen to the school gate.', updated: '2026-12-26', parts: [
      ['How it works', 'journey'], ['The parent app', 'parents'], ['Marks on the lid', 'mark'], ['Who sees what', 'privacy'], ['The control room', 'control'], ['Questions', 'questions'], ['Ask for your school', 'ask'],
    ] },
  ] },
  { id: 'who', title: 'Find your part', pages: [
    { path: '/school-lunch-delivery-hyderabad/', label: 'School lunch delivery', about: 'For parents: how pickup works, what to pack, and what happens when the day changes.', updated: '2026-12-26' },
    { path: '/schools/', label: 'For schools', about: 'One drop point, one list, and what your front desk sees.', updated: '2026-12-26' },
    { path: '/riders/', label: 'For riders', about: 'What a morning on the road looks like, and what you need to join.', updated: '2026-12-26' },
  ] },
  { id: 'help', title: 'Talk to us', pages: [
    { path: '/contact/', label: 'Contact us', about: 'The right mailbox for support, riders, payments, privacy and child safety.', updated: '2026-12-26' },
  ] },
  { id: 'print', title: 'The small print', pages: [
    { path: '/privacy/', label: 'Privacy policy', about: 'What we collect, who can see it and how long we keep it.', updated: '2026-12-25' },
    { path: '/terms/', label: 'Terms of service', about: 'Plans, leave days, refunds and what we each agree to.', updated: '2026-12-25' },
    { path: '/delete-account/', label: 'Delete your account', about: 'How to close your account, and what is deleted.', updated: '2026-12-25' },
    { path: '/credits/', label: 'Photo credits', about: 'The photographers whose pictures we use.', updated: '2026-12-26', index: false },
    { path: '/sitemap/', label: 'Sitemap', about: 'You are here.', updated: '2026-12-26' },
  ] },
];

export const PAGES: SitePage[] = PAGE_GROUPS.flatMap((g) => g.pages);
