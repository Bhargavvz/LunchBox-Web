import { MAILBOXES } from '~/lib/brand';
import type { ReactNode } from 'react';

/** The frame around the privacy, terms and account-deletion texts in this folder. */
export function PublicPage({ title, updated, intro, children }: {
  title: string;
  updated?: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <header className="page-head">
        <h1 className="painted">{title}</h1>
        {updated ? <p>Last updated {updated}</p> : null}
        {intro ? <div>{intro}</div> : null}
      </header>
      <article className="legal">{children}</article>
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function MailLink({ box, subject }: { box: keyof typeof MAILBOXES; subject?: string }) {
  const address = MAILBOXES[box].address;
  return <a href={subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`}>{address}</a>;
}
