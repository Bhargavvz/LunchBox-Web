import { BRAND, COMPLAINT_SUBJECT, SERVICE_CITY } from '~/lib/brand';
import Link from './Link';
import { MailLink, PublicPage, Section } from './PublicPage';

/**
 * The terms linked from both apps (sign-up, sign-in and account screens). They describe how the service works as built:
 * prepaid plans, the evening cut-off, the pickup code, the handover photo and account deletion.
 */
export default function TermsPage() {
  return (
    <PublicPage title="Terms of service" updated="25 December 2026">
      <p>
        These terms are the agreement between you and {BRAND.operator} (“we”) when you use the {BRAND.name} app for parents,
        the {BRAND.name} Rider app or this website. By creating an account you accept them. If you do not agree, please do
        not use the service.
      </p>

      <Section title="What we do">
        <p>
          We collect lunchboxes that families pack at home and hand them over at the child’s school before lunch. We carry
          the lunchbox; we do not cook, check or change the food in it. The service runs in {SERVICE_CITY}, only for
          the areas and schools shown in the app.
        </p>
      </Section>

      <Section title="Your account">
        <ul className="list-disc space-y-1 pl-6">
          <li>You must be 18 or older. Children do not have accounts: a parent or legal guardian adds them and agrees on their behalf.</li>
          <li>Give correct details for your child, school, class and pickup address, and keep them up to date. A wrong detail can send a lunchbox to the wrong place.</li>
          <li>You sign in with a code sent to your phone. Never share that code. Tell us at once if someone else may be using your account.</li>
        </ul>
      </Section>

      <Section title="Plans, payment and renewal">
        <ul className="list-disc space-y-1 pl-6">
          <li>You pay for a plan in advance. The price, the number of days, any trial and any discount are shown before you pay.</li>
          <li>Payments are handled by Razorpay. We never see or store your card, UPI or bank details.</li>
          <li>A plan does not renew by itself. We remind you before it ends, and you choose whether to pay for the next period.</li>
          <li>If we change a price, it applies from your next payment, not to a period you have already paid for.</li>
        </ul>
      </Section>

      <Section title="Leave days, cancelling and refunds">
        <ul className="list-disc space-y-1 pl-6">
          <li>Mark a day your child will not need a lunchbox as a leave day in the app, before the cut-off time shown there. After the cut-off, the next day’s pickup is already planned.</li>
          <li>There are no deliveries on days the school is closed.</li>
          <li>You can cancel a plan in the app, or through support where the app says so. Pickups that are still open to change are then cancelled.</li>
          <li><b>No refunds:</b> plans are paid in advance. If you cancel before the paid period ends, the unused days are not refunded. Leave days are not refunded either. Because a plan does not renew by itself, you can also use it until the last paid day and let it end.</li>
          <li>Money taken twice or by mistake is not covered by this: write to <MailLink box="billing" /> and we return it. Nothing here takes away rights you have under Indian consumer law.</li>
        </ul>
      </Section>

      <Section title="At your door">
        <ul className="list-disc space-y-1 pl-6">
          <li>Have the lunchbox closed, labelled with your child’s name and ready when the pickup window starts.</li>
          <li>Give the lunchbox only to the rider shown in the app, and show the pickup code or QR only when they are at your door.</li>
          <li>The rider waits for a few minutes. If nobody hands over the lunchbox in that time, the pickup is marked as missed and that day’s delivery does not take place.</li>
          <li>Pack only food, drinks and cutlery. Do not send money, valuables, medicines, glass that can break, or anything illegal or dangerous.</li>
        </ul>
      </Section>

      <Section title="Food and allergies">
        <p>
          You are responsible for the food: that it is fresh, safe for your child and packed so that it stays good until
          lunch. Lunchboxes travel together in closed bags without cooling. If your child has a severe allergy, please also
          tell the school directly; a note in the app does not replace that.
        </p>
      </Section>

      <Section title="At the school">
        <p>
          The rider hands the lunchbox over at the point the school has agreed with us and takes a photo of the handover,
          which you can see in the app. From then on the school passes it to your child under its own rules.
        </p>
      </Section>

      <Section title="When something goes wrong">
        <ul className="list-disc space-y-1 pl-6">
          <li>We work to deliver before the lunch bell, but traffic, weather, breakdowns, strikes or school closures can cause delays. If a lunchbox will not arrive, we tell you in the app so that you can arrange something else.</li>
          <li>If a lunchbox is lost or damaged while we carry it, tell us through Help &amp; support within 48 hours.</li>
          <li>As far as the law allows, what we owe you for a delivery that went wrong is limited to the value of the lunchbox and what you paid for that delivery. This limit does not apply to injury, or to harm caused on purpose or by gross negligence.</li>
        </ul>
      </Section>

      <Section title="Fair use">
        <p>
          Treat riders, school staff and our team with respect. Do not misuse the service, for example with false
          information, another person’s account, attempts to break into it or threats. We may pause or close an account that
          does this, or that puts a child, a rider or anyone else at risk. We tell you why, unless the law stops us.
        </p>
      </Section>

      <Section title="For riders">
        <ul className="list-disc space-y-1 pl-6">
          <li>You can use the rider app once our operations team has approved you. Carry a valid driving licence, registration and insurance for a motor vehicle, and follow traffic rules.</li>
          <li>Never open a lunchbox. Never hand one to anyone except the school, or another rider when the app tells you to.</li>
          <li>The app shares your location while your route is active. It is used for deliveries and safety only.</li>
          <li>Addresses, names and photos in the app are for today’s delivery only. Do not copy, keep or share them.</li>
          <li>Your earnings are shown in the app. Questions about pay go to <MailLink box="riders" />. If you have signed a separate agreement with us, that agreement comes first.</li>
        </ul>
      </Section>

      <Section title="Closing your account">
        <p>
          You can delete your account at any time: see <Link href="/delete-account/" className="text-primary underline">how to delete your account</Link>.
          How we treat personal data is described in our <Link href="/privacy/" className="text-primary underline">privacy policy</Link>.
        </p>
      </Section>

      <Section title="Changes, law and contact">
        <p>
          If we change these terms in a way that matters to you, we tell you in the app before the change applies. Indian law
          applies, and the courts in {SERVICE_CITY} decide disputes that we cannot settle together; you can always go to a
          consumer commission near you.
        </p>
        <p>
          Questions: <MailLink box="support" />. Complaints: our grievance officer at <MailLink box="privacy" subject={COMPLAINT_SUBJECT} />,
          with the subject “{COMPLAINT_SUBJECT}”, who acknowledges within 24 hours and replies within 7 days.
        </p>
      </Section>
    </PublicPage>
  );
}
