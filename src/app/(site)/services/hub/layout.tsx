import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Work hub',
  description: `A desk, a socket, Wi-Fi and coffee brought to you at ${SITE.name} in ${SITE.town}. Drop in for half a day or a full day, or book a meeting room.`,
  path: '/services/hub',
});

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'What we do', path: '/services' },
          { name: 'Work hub', path: '/services/hub' },
        ])}
      />
      {children}
    </>
  );
}
