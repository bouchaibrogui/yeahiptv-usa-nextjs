import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import { TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service — Yeah! IPTV USA',
  description:
    'Terms of service for yeahiptv-usa.com: the free trial, plans, payments, refunds, devices and fair use of the Yeah! IPTV USA subscription.',
  alternates: { canonical: 'https://yeahiptv-usa.com/terms', languages: { en: 'https://yeahiptv-usa.com/terms' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms')} />
      <h1 className="text-4xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        These terms apply to the use of yeahiptv-usa.com and to the IPTV subscription sold through it. By starting a free trial or buying a plan, you agree to these terms.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">The service</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Yeah! IPTV USA is a paid IPTV subscription that gives access to live channels, movies and series through third-party player apps on your own devices. We do not host any streams on this website. Channel line-ups, picture quality and app compatibility can change, and a specific channel or feature is not guaranteed for the whole life of a plan.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Free trial</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Every new customer can start with a free 24-hour trial, with no card details required. The trial is for testing the service on your own TV and internet connection before you pay. One trial per household.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Plans and payments</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Plans are sold as Basic or Premium, for 1, 3, 6 or 12 months, for 1 to 4 devices. Prices are shown on the <Link href="/plans" className="font-bold text-brand-dark">plans page</Link> in US dollars. Payment is confirmed over WhatsApp before activation. A plan starts when we activate it, not when you pay, and it runs for the period you bought.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Devices and fair use</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Your plan covers the number of devices you paid for, used at the same time. Sharing your login details beyond the devices on your plan, reselling your subscription without a reseller agreement, or using the service to rebroadcast channels is not allowed and can lead to the plan being suspended without a refund.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Refunds</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        If the service does not work and our support team cannot fix it, you can ask for a refund within 7 days of purchase (30 days for annual plans). See the full <Link href="/refund-policy" className="font-bold text-brand-dark">refund policy</Link>.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Support</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Support is available on WhatsApp, including free remote installation help. Most setup problems are solved the same day.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Still unsure? <a href={TRIAL_LINK} className="font-bold text-brand-dark">Start a free 24-hour trial</a> — no card details needed.
      </p>
    </article>
  );
}
