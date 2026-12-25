import Link from './Link';
import { MailLink, PublicPage, Section } from './PublicPage';

/** The account deletion page Google Play asks for: how to delete, what is deleted, what is kept and for how long. */
export default function DeleteAccountPage() {
  return (
    <PublicPage title="Delete your Priya LunchBox account" updated="25 December 2026">
      <Section title="Parents: in the app (fastest)">
        <ol className="list-decimal space-y-1 pl-6">
          <li>Open the Priya LunchBox app and sign in.</li>
          <li>Go to <b>Account</b>.</li>
          <li>Tap <b>Delete account</b> and confirm.</li>
        </ol>
        <p>Your account is deleted straight away and you are signed out. Any active lunch plan ends, and days you have already paid for are not refunded.</p>
      </Section>

      <Section title="Riders: in the rider app">
        <ol className="list-decimal space-y-1 pl-6">
          <li>Open the Priya LunchBox Rider app and sign in.</li>
          <li>Go to <b>Profile</b>.</li>
          <li>Tap <b>Delete account</b> and confirm.</li>
        </ol>
        <p>
          Your account is deleted straight away and planned shifts are cancelled. It is not possible while lunchboxes are
          with you, on a day you have worked, or before we have paid what you earned; the app tells you which one it is.
          To be paid out sooner, write to <MailLink box="riders" subject="Close my rider account" />.
        </p>
      </Section>

      <Section title="Without the app">
        <p>
          Email <MailLink box="privacy" subject="Delete my Priya LunchBox account" /> from any address, with the mobile
          number you signed in with. We check that the request matches the number on the account and delete it within 7 days.
        </p>
      </Section>

      <Section title="What is deleted">
        <ul className="list-disc space-y-1 pl-6">
          <li>Your name, phone number, email and profile photo.</li>
          <li>Your children’s details and the notes for their schools.</li>
          <li>Your pickup addresses, map pins and instructions.</li>
          <li>Leave days, notifications and your sign-in account.</li>
          <li>For riders: your vehicle details, home area, payout bank link, location history and the notes about your approval.</li>
          <li>Photos you sent to support. Your support conversations are kept without your name, so the record of what we did stays correct.</li>
        </ul>
      </Section>

      <Section title="What is kept, and why">
        <ul className="list-disc space-y-1 pl-6">
          <li><b>Payment records</b> (amount, date, method, Razorpay reference) for as long as Indian tax and accounting law requires. They are not linked to your name after deletion.</li>
          <li><b>Past delivery records</b> without your personal details, so riders’ earnings and payouts stay correct.</li>
          <li><b>Riders’ earnings and payout records</b>, for the same legal reason as payments.</li>
          <li><b>Security and audit logs</b> for up to 3 years, then deleted.</li>
        </ul>
        <p>Handover photos and rider location history are deleted automatically after 90 days.</p>
      </Section>

      <p className="text-sm text-muted-foreground">More in our <Link href="/privacy/" className="text-primary underline">privacy policy</Link>.</p>
    </PublicPage>
  );
}
