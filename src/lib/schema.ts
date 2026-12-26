/** Facts about the business for search engines (schema.org). Only things the site itself says: no prices, reviews or street address. */
import { BRAND, MAILBOXES, SERVICE_CITY } from './brand';

const at = (path: string) => new URL(path, BRAND.website).href;
const ORG = at('/#organization');
const SITE = at('/#website');

export const organization = {
  '@type': 'Organization', '@id': ORG, name: BRAND.name, url: at('/'), slogan: BRAND.tagline, email: MAILBOXES.support.address,
  description: `Priya LunchBox collects lunch that families cook at home and hands it over at the child’s school. Starting in ${SERVICE_CITY}.`,
  logo: { '@type': 'ImageObject', url: at('/icon-512.png'), width: 512, height: 512 },
  areaServed: { '@type': 'City', name: SERVICE_CITY },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: MAILBOXES.support.address, url: at('/contact/'), availableLanguage: ['en', 'hi'] },
};

export const website = { '@type': 'WebSite', '@id': SITE, name: BRAND.name, alternateName: ['PriyaLunchBox', BRAND.domain], url: at('/'), inLanguage: 'en-IN', publisher: { '@id': ORG } };

export const webPage = (url: string, name: string, description: string) => ({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description, inLanguage: 'en-IN', isPartOf: { '@id': SITE }, about: { '@id': ORG } });

export const service = {
  '@type': 'Service', '@id': at('/#service'), name: `School lunchbox delivery in ${SERVICE_CITY}`, serviceType: 'Lunchbox pickup from home and delivery to school',
  description: 'A rider collects a home-packed lunchbox from the family’s door and hands it over at the child’s school before lunch. Parents follow it on a map and see a handover photo.',
  provider: { '@id': ORG }, areaServed: { '@type': 'City', name: SERVICE_CITY }, audience: { '@type': 'Audience', audienceType: 'Parents of school children' }, url: at('/school-lunch-delivery-hyderabad/'),
};

export const faqPage = (items: [string, string][]) => ({ '@type': 'FAQPage', mainEntity: items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });

export const breadcrumbs = (label: string, url: string) => ({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: at('/') }, { '@type': 'ListItem', position: 2, name: label, item: url }] });
