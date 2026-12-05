import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, lodgingJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

const DESCRIPTION = `Quiet rooms in ${SITE.town} for people in town on business or passing through the border, with a desk, Wi-Fi and breakfast from our own kitchen.`;

export const metadata = pageMetadata({
  title: 'Rooms',
  description: DESCRIPTION,
  path: '/services/accommodation',
});

export default function AccommodationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          lodgingJsonLd({ description: DESCRIPTION, image: '/images/rooms/room-double-bed.webp' }),
          breadcrumbJsonLd([
            { name: 'What we do', path: '/services' },
            { name: 'Rooms', path: '/services/accommodation' },
          ]),
        ]}
      />
      {children}
    </>
  );
}
