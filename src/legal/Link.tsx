import type { AnchorHTMLAttributes } from 'react';

/** A plain link, so the legal texts read the same here and in the staff console. */
export default function Link(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} />;
}
