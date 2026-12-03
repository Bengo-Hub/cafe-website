'use client';

import { SITE, whatsappHref } from '@/lib/site';
import { useEffect } from 'react';

const VERA_WIDGET_URL = 'https://marketflow.codevertexafrica.com/widget/chat.js';
const VERA_API_URL    = 'https://marketflowai.codevertexafrica.com';

// Loads the MarketFlow chat widget for the Urban Loft public site.
// Uses useEffect so document.currentScript is properly set when chat.js
// runs — next/script lazyOnload injects via its own scheduler and breaks
// document.currentScript, so we inject manually like VeraWidget does.
export function VeraScript() {
  useEffect(() => {
    if ((window as unknown as Record<string, unknown>).__veraLoaded) return;

    const script = document.createElement('script');
    script.src   = VERA_WIDGET_URL;
    script.async = true;
    script.setAttribute('data-tenant',        'urban-loft');
    script.setAttribute('data-mode',          'tenant');
    script.setAttribute('data-api-url',       VERA_API_URL);
    // The assistant carries the cafe's own name, with no "AI" (owner, 2026-12-03); "Vera" stays on Codevertex's sites.
    script.setAttribute('data-widget-title',  SITE.name);
    script.setAttribute('data-subtitle',      SITE.name);
    script.setAttribute('data-persona',       'urban-loft-cafe');
    script.setAttribute('data-business-type', 'cafe');
    // The logo's rust, like every action on the site.
    script.setAttribute('data-primary-color', '#bb542f');
    script.setAttribute('data-accent-color',  '#9a4325');
    script.setAttribute('data-whatsapp',      whatsappHref(SITE.phone).replace('https://wa.me/', ''));
    script.setAttribute('data-theme',         'auto');
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
      delete (window as unknown as Record<string, unknown>).__veraLoaded;
    };
  }, []);

  return null;
}
