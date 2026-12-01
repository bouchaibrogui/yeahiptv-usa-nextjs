import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Disclaimer — Yeah! IPTV Review',
  description:
    'Disclaimer: yeahiptv-usa.com is an independent review and setup guide. We are not affiliated with Yeah! IPTV and we do not host any streams.',
  alternates: { canonical: 'https://yeahiptv-usa.com/disclaimer', languages: { en: 'https://yeahiptv-usa.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Yeah! IPTV USA (yeahiptv-usa.com) is an independent review and setup guide. We are <strong className="text-slate-900">not affiliated with Yeah! IPTV</strong>, and Yeah! IPTV does not endorse this website. Any trademarks, brand names and channel names mentioned on this site belong to their respective owners and are used only to describe and review the service.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">No streams hosted here</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We do not host, upload or stream any television channels, movies or series on this website. This site contains written guides, reviews and setup instructions only. The IPTV subscription described on this site is delivered through third-party player apps (such as TiviMate, IBO Player and IPTV Smarters Pro) after activation over WhatsApp.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Reviews are our own opinion</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The reviews, comparisons and channel lists on this site reflect our own testing and the experience of the service we sell and support. Channel line-ups, picture quality and app behaviour can change over time, and the availability of a particular channel or feature is not guaranteed. Always test the service first with the free 24-hour trial before you pay anything.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Prices and availability</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices shown on this site are in US dollars and may change. The price confirmed to you on WhatsApp at the time of your order is the price that applies. Plans, features and the free trial are subject to change without notice.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your responsibility</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You are responsible for using any IPTV service in line with the laws of your country and the terms of the apps you install. If you are unsure whether a service is lawful where you live, check your local rules before subscribing.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Questions? <a href={TRIAL_LINK} className="font-bold text-brand-dark">Start a free 24-hour trial</a> or contact us on WhatsApp — we answer on WhatsApp.
      </p>
    </article>
  );
}
