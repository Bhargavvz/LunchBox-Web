/**
 * Names, web addresses, mailboxes and support hours shown on this site. The phone apps and the staff console keep their
 * own copy in the LunchBox project (packages/api-client/src/brand.ts), so change both.
 */

export const BRAND = {
  name: 'Priya LunchBox',
  /** For tight spaces (tab titles, notification headers). */
  shortName: 'Priya LunchBox',
  parentAppName: 'Priya LunchBox',
  riderAppName: 'Priya LunchBox Rider',
  consoleName: 'Priya LunchBox Console',
  tagline: 'From Home to School, Fresh Meals, Brighter Futures.',
  domain: 'priyalunchbox.in',
  website: 'https://priyalunchbox.in',
  privacyUrl: 'https://priyalunchbox.in/privacy/',
  termsUrl: 'https://priyalunchbox.in/terms/',
  deleteAccountUrl: 'https://priyalunchbox.in/delete-account/',
  contactUrl: 'https://priyalunchbox.in/contact/',
  /** Team that runs the service, used in legal text. */
  operator: 'Priya LunchBox',
  country: 'India',
} as const;

export type MailboxKey = 'support' | 'riders' | 'billing' | 'privacy' | 'safety';

export interface Mailbox {
  key: MailboxKey;
  address: string;
  /** Short label for a list of contacts. */
  label: string;
  /** What to write about. */
  purpose: string;
  /** Who the mailbox is for. */
  audience: 'everyone' | 'riders';
}

/**
 * Every mailbox on priyalunchbox.in (five, the limit of the mail plan). General and school enquiries go to support;
 * formal complaints go to privacy, which the grievance officer reads, because they may be about the support team.
 */
export const MAILBOXES: Record<MailboxKey, Mailbox> = {
  support: {
    key: 'support',
    address: 'support@priyalunchbox.in',
    label: 'Customer support',
    purpose: 'Help with pickups, deliveries, your plan or the app, and questions from new families and schools.',
    audience: 'everyone',
  },
  riders: {
    key: 'riders',
    address: 'riders@priyalunchbox.in',
    label: 'Rider support',
    purpose: 'Joining as a rider, shifts, routes and earnings.',
    audience: 'riders',
  },
  billing: {
    key: 'billing',
    address: 'billing@priyalunchbox.in',
    label: 'Payments',
    purpose: 'Invoices, wrong or double charges, and rider payouts.',
    audience: 'everyone',
  },
  privacy: {
    key: 'privacy',
    address: 'privacy@priyalunchbox.in',
    label: 'Privacy and complaints',
    purpose: 'Copies of your data, corrections, account deletion, and formal complaints to our grievance officer.',
    audience: 'everyone',
  },
  safety: {
    key: 'safety',
    address: 'safety@priyalunchbox.in',
    label: 'Child safety',
    purpose: 'Anything that worries you about a child\'s safety. Read by the safety team first, at any hour.',
    audience: 'everyone',
  },
};

/** Contacts shown in the parent app, most useful first. */
export const PARENT_CONTACTS: readonly MailboxKey[] = ['support', 'billing', 'safety', 'privacy'];
/** Contacts shown in the rider app, most useful first. */
export const RIDER_CONTACTS: readonly MailboxKey[] = ['riders', 'billing', 'safety', 'privacy'];
/** Contacts on the public Contact page. */
export const PUBLIC_CONTACTS: readonly MailboxKey[] = ['support', 'riders', 'billing', 'safety', 'privacy'];

/** Subject for formal complaints, so the grievance officer can tell them from other mail in the privacy mailbox. */
export const COMPLAINT_SUBJECT = 'Complaint for the grievance officer';

/**
 * Support desk hours as shown to people (India time). The backend's SUPPORT_HOURS_START / SUPPORT_HOURS_END decide
 * the real targets and the apps show the server's values when they have them; these are the fallback text.
 */
export const SUPPORT_HOURS = {
  opens: '07:00',
  closes: '21:00',
  days: 'every day',
  timeZone: 'Asia/Kolkata',
  label: '7 AM – 9 PM, every day',
} as const;

export function mailto(key: MailboxKey, subject?: string): string {
  const address = MAILBOXES[key].address;
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}

/** The city the service starts in. */
export const SERVICE_CITY = 'Hyderabad';
