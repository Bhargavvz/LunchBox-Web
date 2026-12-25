import { SERVICE_CITY } from './brand';

/** Answers follow the app's own rules (terms page, docs/state-machine.md). No prices or dates: none are decided yet. */
export const QUESTIONS: [string, string][] = [
  ['Do you cook the food?', 'No. You cook it and you pack it. We never open the box, and what goes inside is up to you. If your child has an allergy, you can add a note that only the school sees.'],
  ['Which schools can I use it for?', `We are starting in ${SERVICE_CITY}, one school at a time. Tell us yours below: where families ask is where we go first.`],
  ['What does it cost?', 'Prices will be in the app when we open. You choose a monthly or quarterly plan and see the full price before you pay. It never renews by itself.'],
  ['What if my child is not going to school?', 'Mark a leave day in the calendar until 9 pm the evening before, and no rider comes. School holidays are skipped for you.'],
  ['Do I get money back for days I skip?', 'No. Days you don’t use, including leave days, are not refunded, so choose the weekdays that suit you when you start a plan. If you are ever charged twice or the wrong amount, we return it.'],
  ['What if nobody is home at pickup time?', 'The rider waits a few minutes, then has to leave so that other children’s lunches are not late. You get an alert, and that day’s delivery does not take place. Anyone at home can hand over the box, as long as they have the code.'],
  ['Will the food stay hot?', 'We don’t heat or cool lunchboxes. It leaves your kitchen mid-morning and reaches school before lunch, so pack it in the box you would trust on any school day.'],
  ['Can other parents or riders see my phone number?', 'No. Riders see your first name, your address and the note you leave for them. If something needs sorting out, our support team is in the middle.'],
  ['When can I get the app?', 'It is coming to Google Play. Write to us about your school and we will reply there.'],
];
