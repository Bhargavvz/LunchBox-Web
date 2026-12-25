import { COMPLAINT_SUBJECT } from '~/lib/brand';
import Link from './Link';
import { MailLink, PublicPage, Section } from './PublicPage';

/**
 * The privacy policy linked from Google Play and the apps. It describes what the code does: what is collected, who
 * sees it, how long it is kept and how to use your rights under India's Digital Personal Data Protection Act.
 */
export default function PrivacyPage() {
  return (
    <PublicPage title="Privacy policy" updated="25 December 2026">
      <p>
        Priya LunchBox takes home-cooked lunchboxes from your home to your child’s school. This policy explains what we
        collect in the Priya LunchBox app for parents and the Priya LunchBox Rider app, why, who can see it, how long we keep it and the
        choices you have. We collect only what we need to run deliveries safely and on time.
      </p>

      <Section title="What we collect from parents">
        <ul className="list-disc space-y-1 pl-6">
          <li><b>Account:</b> your mobile number (you sign in with a code sent by SMS), name, preferred language, and an email address and profile photo if you add them.</li>
          <li><b>Your children:</b> name, school, class, section, roll number and an optional note for the school (for example allergies). We process children’s data only with your consent as their parent.</li>
          <li><b>Pickup addresses:</b> the address, a map pin you place yourself, a landmark and instructions for the rider.</li>
          <li><b>Plans and payments:</b> the plan, pickup days, leave days, and payment records (amount, date, method and the Razorpay reference). Card, UPI and bank details are entered on Razorpay’s secure page and never reach Priya LunchBox.</li>
          <li><b>Deliveries:</b> order history, pickup and handover times, the photo taken at the school gate, and ratings you give.</li>
          <li><b>Location:</b> the parent app uses your location only when you choose “use my location” to place an address pin. It does not track you.</li>
          <li><b>Support conversations:</b> the messages and photos you send through Help &amp; support, which order they are about, and the rating you give our help.</li>
          <li><b>Device:</b> a notification token so we can send delivery updates, and basic technical logs (IP address, app version) to keep the service secure.</li>
        </ul>
      </Section>

      <Section title="What we collect from riders">
        <p>
          Name, mobile number, vehicle details, shift times, earnings and bank details for payouts (through RazorpayX).
          While a rider’s route is active, the rider app shares the phone’s location so parents can follow their child’s
          lunchbox and operations can keep deliveries on time. When one rider has to pass lunchboxes to another, each sees the other’s first name and the meeting point. Location is not collected outside an active route. Riders’ support conversations are kept like parents’ (below).
        </p>
      </Section>

      <Section title="Who can see what">
        <ul className="list-disc space-y-1 pl-6">
          <li><b>Riders</b> see a parent’s first name, the pickup address, landmark and instructions, and the child’s first name and class. They never see phone numbers.</li>
          <li><b>Parents</b> see the rider’s first name, vehicle and rating, and the rider’s position on a map only while their child’s lunchbox is on the way (and only if live tracking is turned on).</li>
          <li><b>Schools</b> see which children’s lunchboxes are arriving, with the note you wrote for the school.</li>
          <li><b>Priya LunchBox staff</b> see what they need to run deliveries and help you. Support agents see your phone number partly hidden; every access to personal data is logged.</li>
          <li><b>Service providers</b> that process data for us: Google Firebase (sign-in, notifications, photo storage), Razorpay (payments and rider payouts), MSG91 (SMS updates) and Amazon Web Services (hosting). We do not sell personal data or use it for advertising.</li>
        </ul>
      </Section>

      <Section title="How long we keep it">
        <ul className="list-disc space-y-1 pl-6">
          <li>Account, children and address data, and a rider’s profile and vehicle details: until you delete your account.</li>
          <li>Rider location history: 90 days. Handover photos: 90 days.</li>
          <li>Support conversations: until you delete your account (then kept without your name). Photos sent to support: 180 days after the conversation closes.</li>
          <li>Backups: copies of the database are kept in private storage for up to 6 months, so we can recover from a fault, and then deleted. A deleted account is not brought back from a backup.</li>
          <li>Payment records, and riders’ earnings and payout records: as long as Indian tax and accounting law requires, even after an account is deleted.</li>
          <li>Security and audit logs: up to 3 years.</li>
        </ul>
      </Section>

      <Section title="Your rights and choices">
        <ul className="list-disc space-y-1 pl-6">
          <li><b>See your data:</b> Account → Download my data in the parent app, Profile → Download my data in the rider app.</li>
          <li><b>Correct it:</b> parents edit their profile, children and addresses in the app; riders write to <MailLink box="riders" />.</li>
          <li><b>Withdraw consent:</b> turn live tracking off under Account → Live location; you can withdraw other consents by deleting your account.</li>
          <li><b>Delete your account:</b> Account → Delete account (riders: Profile → Delete account), or see <Link href="/delete-account/" className="text-primary underline">how to delete your account</Link>.</li>
          <li><b>Notifications:</b> turn them off in your phone’s settings.</li>
        </ul>
      </Section>

      <Section title="Security">
        <p>
          Data is encrypted in transit (HTTPS), sign-in uses one-time SMS codes, staff sign in with a second step, pickup
          codes are encrypted, and photos are stored in a private bucket reachable only through short-lived links.
        </p>
      </Section>

      <Section title="Contact and grievances">
        <p>
          For anything about your data, write to <MailLink box="privacy" />. For a complaint, write to our grievance officer
          at <MailLink box="privacy" subject={COMPLAINT_SUBJECT} />, with the subject “{COMPLAINT_SUBJECT}”: we acknowledge within 24 hours and reply within 7 days. If you are not satisfied,
          you may complain to the Data Protection Board of India. Anything about a child’s safety goes
          to <MailLink box="safety" /> and is read first, at any hour.
        </p>
      </Section>
    </PublicPage>
  );
}
