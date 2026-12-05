import { JsonLd } from '@/components/JsonLd';
import { answerText, faqItems } from '@/lib/faq';
import { FALLBACK_HOURS, everyDay, hoursLabel } from '@/lib/hours';
import { orderingUrl } from '@/lib/ordering-url';
import { faqJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Questions and answers',
  description: `Opening hours, table bookings, delivery around ${SITE.town}, M-Pesa payment, the work hub, vegetarian food and loyalty points at ${SITE.name}.`,
  path: '/faq',
});

// Built with the site's fallback hours, the same values the page shows until the tenant's hours load.
const items = faqItems({
  hoursLabel: hoursLabel(FALLBACK_HOURS),
  daily: everyDay(FALLBACK_HOURS) !== null,
  storeHref: orderingUrl('/catalog'),
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={faqJsonLd(items.map((i) => ({ question: i.question, answer: answerText(i.answer) })))} />
      {children}
    </>
  );
}
