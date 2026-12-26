# priyalunchbox.in

The public website of Priya LunchBox. Astro, GSAP and Lenis; it builds to plain files in `dist/` and is hosted on Vercel.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type check
pnpm build      # writes dist/
pnpm preview    # the built site on http://localhost:4322
```

Uses Node 26 and pnpm 9. Add packages with `pnpm add -w <name>`.

| To change | Edit |
|---|---|
| A section of the home page | `src/components/sections/` |
| The questions and answers | `src/lib/questions.ts` |
| Mailboxes, support hours, city | `src/lib/brand.ts` |
| The list of pages (sitemap, footer, XML sitemap) | `src/lib/pages.ts` |
| The parent, school and rider pages | `src/pages/school-lunch-delivery-hyderabad.astro`, `schools.astro`, `riders.astro` |
| Business details for search engines | `src/lib/schema.ts` |
| Privacy policy, terms, account deletion | `src/legal/` |
| Colours, buttons, lettering | `src/styles/global.css` |
| Animation | `src/scripts/home.ts` |
| App screens and photos | `src/assets/` (add new photographers to `src/pages/credits.astro`) |
| The picture shown when a link is shared | `public/share.png` (1200 × 630) |
| Security headers and caching | `vercel.json` |

The phone apps link to `/contact/`, `/privacy/`, `/terms/` and `/delete-account/`: keep those addresses. The LunchBox
project has its own copy of the legal texts and mailboxes for the staff console and the apps
(`apps/admin/src/app/{privacy,terms,delete-account}/page.tsx`, `packages/api-client/src/brand.ts`), so change both.
