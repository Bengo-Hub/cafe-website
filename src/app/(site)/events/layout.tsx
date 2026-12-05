import { JsonLd } from '@/components/JsonLd';
import { config } from '@/config/env';
import type { CatalogEvent } from '@/lib/api/events';
import { eventJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: "What's on",
  description: `Regular nights and one-off events at ${SITE.name} in ${SITE.town}. See what is coming up and book a place, or book a table and come along.`,
  path: '/events',
});

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The cafe's upcoming dated events from the online store's catalog, the same list the page loads in
 * the browser. Refreshed hourly. Any failure gives an empty list so the page still renders.
 */
async function upcomingEvents(): Promise<CatalogEvent[]> {
  const slug = config.tenant.slug;
  const url = `${config.services.ordering}/api/v1/${slug}/catalog/items?item_type=service&tags=event&is_available=true&limit=50&offset=0`;
  try {
    const res = await fetch(url, {
      headers: { 'X-Tenant-Slug': slug, ...(UUID.test(config.tenant.id) ? { 'X-Tenant-ID': config.tenant.id } : {}) },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const body = (await res.json()) as { data?: CatalogEvent[] };
    return body.data ?? [];
  } catch {
    return [];
  }
}

export default async function EventsLayout({ children }: { children: React.ReactNode }) {
  const now = Date.now();
  // Only one-off events with a start date: a recurring night has no single date to give.
  const dated = (await upcomingEvents()).flatMap((e) => {
    const start = e.eventStartAt || e.scheduledFor;
    if (!start || e.metadata?.is_recurring || Number.isNaN(Date.parse(start))) return [];
    if (Date.parse(e.eventEndAt || start) < now) return [];
    return [
      eventJsonLd({
        name: e.name,
        description: e.description,
        startDate: start,
        endDate: e.eventEndAt,
        image: e.imageUrl,
        price: e.basePrice,
        currency: e.currency,
      }),
    ];
  });

  return (
    <>
      {dated.length > 0 && <JsonLd data={dated} />}
      {children}
    </>
  );
}
