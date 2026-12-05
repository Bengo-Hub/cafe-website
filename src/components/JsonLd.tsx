import { jsonLdHtml } from '@/lib/seo';

/** Structured data rendered into the server HTML, where crawlers read it without running scripts. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(data) }} />;
}
