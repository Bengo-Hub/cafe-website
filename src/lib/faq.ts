/**
 * The questions on /faq. The page renders the links; the FAQPage structured data uses the plain
 * text, so both come from this one list.
 */
import { SITE } from './site';

/** A run of answer text, or a link inside it. A href starting with "/" is a page on this site. */
export type AnswerPart = string | { text: string; href: string };

export type FaqItem = { question: string; answer: AnswerPart[] };

export function faqItems({ hoursLabel, daily, storeHref }: { hoursLabel: string; daily: boolean; storeHref: string }): FaqItem[] {
  return [
    { question: 'When are you open?', answer: [daily ? `${hoursLabel}, including weekends and public holidays.` : `${hoursLabel}.`] },
    {
      question: 'Can I book a table?',
      answer: ['Yes. ', { text: 'Book a table online', href: '/reserve' }, ' and we confirm it by phone or text. For groups bigger than 12, call us.'],
    },
    {
      question: 'Do you deliver?',
      answer: [
        `Yes, around ${SITE.town}. `,
        { text: 'Order in the online store', href: storeHref },
        '. It shows the delivery fee for your address before you pay.',
      ],
    },
    { question: 'How can I pay?', answer: ['M-Pesa or cash at the counter. Online orders are paid by M-Pesa when you check out.'] },
    {
      question: 'Can I work from the cafe?',
      answer: [
        'Yes. The ',
        { text: 'work hub', href: '/services/hub' },
        ' has desks with power and Wi-Fi by the half or full day, and meeting rooms you can book.',
      ],
    },
    {
      question: 'Do you have vegetarian food?',
      answer: [
        'Yes, including the Veggie Burger and several breakfasts. Tell us about allergies when you order and the kitchen will tell you what is safe.',
      ],
    },
    {
      question: 'How does the loyalty programme work?',
      answer: [
        'You collect points every time you buy and spend them on later orders. ',
        { text: 'Check your points', href: '/loyalty' },
        ' with your phone number.',
      ],
    },
  ];
}

/** The answer as plain text, for structured data. */
export function answerText(parts: AnswerPart[]): string {
  return parts.map((p) => (typeof p === 'string' ? p : p.text)).join('');
}
