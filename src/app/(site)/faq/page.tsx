'use client';

import { LinkButton, PageIntro, Section } from '@/components/site';
import { useTenantBrand } from '@/components/providers/TenantBrandProvider';
import { orderingUrl } from '@/lib/ordering-url';
import { useOpeningHours } from '@/hooks/use-opening-hours';
import { faqItems, type AnswerPart } from '@/lib/faq';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

const LINK = 'font-semibold text-ink underline underline-offset-4';

function Answer({ parts }: { parts: AnswerPart[] }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          p
        ) : p.href.startsWith('/') ? (
          <Link key={i} href={p.href} className={LINK}>{p.text}</Link>
        ) : (
          <a key={i} href={p.href} className={LINK}>{p.text}</a>
        ),
      )}
    </>
  );
}

export default function FAQPage() {
  const { tenant } = useTenantBrand();
  const storeHref = orderingUrl('/catalog', tenant?.slug || undefined);
  const { label: hoursLabel, daily } = useOpeningHours();
  const items = faqItems({ hoursLabel, daily: !!daily, storeHref });

  return (
    <>
      <PageIntro title="Questions and answers" lede="The things people ask us most. Anything else, call or message us." />
      <Section>
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {items.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="pb-5 pr-8 text-[16px] leading-relaxed text-ink-soft">
                <Answer parts={item.answer} />
              </div>
            </details>
          ))}
        </div>
        <div className="mt-10">
          <LinkButton href="/contact" tone="secondary">Ask us something else</LinkButton>
        </div>
      </Section>
    </>
  );
}
