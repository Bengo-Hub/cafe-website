/**
 * Shared SEO helpers: the site's base URL, per-page metadata and the JSON-LD builders. robots.ts,
 * sitemap.ts, the root layout and the page layouts all read from here, so the fallback URL and the
 * business facts live in one place. Business facts come from SITE (src/lib/site.ts) and the
 * fallback opening hours (src/lib/hours.ts), never from copy written here.
 */
import type { Metadata } from 'next';
import { DAYS, FALLBACK_HOURS, type WeeklyHours } from './hours';
import { orderingUrl } from './ordering-url';
import { SITE, telHref } from './site';

/** The public site's origin without a trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || 'https://theurbanloftcafe.com').replace(/\/+$/, '');

/**
 * The date the public pages last changed, for the sitemap. A fixed date stops crawlers seeing every
 * page as new on each build; move it forward when the copy of the public pages changes.
 */
export const CONTENT_UPDATED = new Date('2026-12-05T00:00:00Z');

/** The default share image (1200 by 630, photographed at the cafe). */
export const DEFAULT_OG_IMAGE = {
  url: '/images/home/og-dining-canopy.jpg',
  width: 1200,
  height: 630,
  alt: `The dining area under the canopy at ${SITE.name}, ${SITE.town}`,
};

/** An absolute URL on this site for a path such as "/faq". */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path === '/' ? '' : path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Metadata for one public page: its title (the root layout adds " | Urban Loft Cafe"), description,
 * canonical URL and the Open Graph and Twitter cards. Open Graph is replaced, not merged, by Next,
 * so the site name, locale and image are repeated here.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: 'en_KE',
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

/** Metadata for account, sign-in and staff pages: kept out of search results. */
export const PRIVATE_METADATA: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

type JsonLd = Record<string, unknown>;

/** The script body for a JSON-LD object, with "<" escaped so text cannot close the script tag. */
export function jsonLdHtml(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const RESTAURANT_ID = `${SITE_URL}/#restaurant`;

/** Latitude and longitude read from the cafe's Google Maps embed (its !3d and !2d values). */
function geo(): JsonLd | undefined {
  const lat = /!3d(-?\d+(?:\.\d+)?)/.exec(SITE.mapEmbed)?.[1];
  const lng = /!2d(-?\d+(?:\.\d+)?)/.exec(SITE.mapEmbed)?.[1];
  if (!lat || !lng) return undefined;
  return { '@type': 'GeoCoordinates', latitude: Number(lat), longitude: Number(lng) };
}

function address(): JsonLd {
  return {
    '@type': 'PostalAddress',
    addressLocality: SITE.town,
    addressRegion: 'Busia County',
    addressCountry: 'KE',
  };
}

function telephone(): string {
  return telHref(SITE.phone).replace('tel:', '');
}

/** schema.org opening hours, with days that share the same hours grouped together. */
export function openingHoursSpecification(hours: WeeklyHours = FALLBACK_HOURS): JsonLd[] {
  const groups = new Map<string, { opens: string; closes: string; days: string[] }>();
  for (const day of DAYS) {
    for (const p of hours[day] ?? []) {
      const key = `${p.open}-${p.close}`;
      const name = day.charAt(0).toUpperCase() + day.slice(1);
      const group = groups.get(key);
      if (group) group.days.push(name);
      else groups.set(key, { opens: p.open, closes: p.close, days: [name] });
    }
  }
  return [...groups.values()].map((g) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: g.days,
    opens: g.opens,
    closes: g.closes,
  }));
}

/** The cafe as a Restaurant, for the home page. */
export function restaurantJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: SITE.name,
    url: SITE_URL,
    image: [absoluteUrl(DEFAULT_OG_IMAGE.url), absoluteUrl('/images/logo/logo.jpeg')],
    logo: absoluteUrl('/images/logo/logo.jpeg'),
    telephone: telephone(),
    email: SITE.email,
    address: address(),
    geo: geo(),
    hasMap: SITE.mapUrl,
    openingHoursSpecification: openingHoursSpecification(),
    priceRange: 'KES 300 - KES 2000',
    servesCuisine: ['International', 'African', 'Italian', 'Asian'],
    acceptsReservations: true,
    menu: orderingUrl('/catalog'),
    sameAs: Object.values(SITE.socials),
  };
}

/** A FAQPage from plain question and answer text. */
export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answer },
    })),
  };
}

/** A BreadcrumbList from the home page down to the current page. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]): JsonLd {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** The rooms as a LodgingBusiness at the cafe's address. */
export function lodgingJsonLd({ description, image }: { description: string; image: string }): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: `Rooms at ${SITE.name}`,
    description,
    url: absoluteUrl('/services/accommodation'),
    image: absoluteUrl(image),
    telephone: telephone(),
    email: SITE.email,
    address: address(),
    geo: geo(),
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Desk', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Breakfast and room service', value: true },
    ],
    containedInPlace: { '@id': RESTAURANT_ID },
  };
}

/** One event held at the cafe. */
export function eventJsonLd(e: {
  name: string;
  description?: string;
  startDate: string;
  endDate?: string;
  image?: string;
  price?: number;
  currency?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.name,
    description: e.description || undefined,
    startDate: e.startDate,
    endDate: e.endDate || undefined,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    image: e.image ? [e.image] : [absoluteUrl(DEFAULT_OG_IMAGE.url)],
    location: { '@type': 'Place', name: SITE.name, address: address(), geo: geo() },
    organizer: { '@type': 'Organization', name: SITE.name, url: SITE_URL },
    offers:
      e.price !== undefined
        ? {
            '@type': 'Offer',
            url: absoluteUrl('/events'),
            price: String(e.price),
            priceCurrency: e.currency || 'KES',
            availability: 'https://schema.org/InStock',
          }
        : undefined,
  };
}
