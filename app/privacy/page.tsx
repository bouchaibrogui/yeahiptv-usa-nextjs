import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy — Yeah! IPTV USA',
  description:
    'Privacy policy for yeahiptv-usa.com: what we collect when you message us on WhatsApp or email, how we use it, and how to ask us to delete it.',
  alternates: { canonical: 'https://yeahiptv-usa.com/privacy', languages: { en: 'https://yeahiptv-usa.com/privacy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy')} />
      <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        This privacy policy explains what yeahiptv-usa.com collects and how it is used. We keep it short on purpose: we only collect what we need to activate your trial or subscription and to help you when something goes wrong.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">What we collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>When you message us on WhatsApp, we see your phone number, your name as shown in WhatsApp, and the content of your messages — including the device details (such as a MAC address) you send us for activation.</li>
        <li>When you email us at {EMAIL}, we see your email address and the content of your email.</li>
        <li>When you browse this site, our hosting provider may log basic technical data such as your IP address, browser type and the pages you visit, for security and to keep the site working.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">How we use it</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We use your details only to activate your free trial or subscription, to send you the login details for your plan, to provide installation help and support, and to process refunds when they apply. We do not sell your personal data to anyone, and we do not use it for advertising to third parties.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">How long we keep it</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We keep your contact and activation details for as long as your subscription is active and for a reasonable period afterwards so we can help with renewals and support. You can ask us at any time to delete your details — message us on WhatsApp or email {EMAIL} and we will remove what we hold, except for records we must keep for accounting or legal reasons.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site does not use advertising cookies or tracking pixels. It may use the minimal technical cookies needed for the site to load and function correctly.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Contact</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        For any privacy question or deletion request, email us at <a href={`mailto:${EMAIL}`} className="font-bold text-brand-dark">{EMAIL}</a> or message us on WhatsApp. This policy may be updated from time to time; the version on this page is the current one.
      </p>
    </article>
  );
}
