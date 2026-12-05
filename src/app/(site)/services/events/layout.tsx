import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Events and catering',
  description: `Birthdays, team days, meetings and family gatherings in our garden in ${SITE.town}, or our food brought to your venue. Tell us the date and guests for a quote.`,
  path: '/services/events',
});

export default function EventServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'What we do', path: '/services' },
          { name: 'Events and catering', path: '/services/events' },
        ])}
      />
      {children}
    </>
  );
}
