import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { StartGuide } from '@/components/Sections';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Yeah! IPTV USA | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://yeahiptv-usa.com/', languages: { en: 'https://yeahiptv-usa.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Yeah! IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://yeahiptv-usa.com/hero-yeahusa.jpg',
  brand: { '@type': 'Brand', name: 'Yeah! IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Yeah! IPTV USA',
  url: 'https://yeahiptv-usa.com/',
  logo: 'https://yeahiptv-usa.com/logo-yeahusa.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@yeahiptv-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@yeahiptv-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — full-bleed banner: background image, dark overlay, centered text */}
      <section className="relative overflow-hidden">
        <Image
          src="/hero-yeahusa.jpg"
          alt="Yeah! IPTV USA — 4K sports and movies at home"
          fill
          className="kenburns object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-950/70" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/80" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-40 text-center sm:pt-48">
          <p className="text-xs font-bold tracking-[0.2em] text-gold-light sm:text-sm sm:tracking-[0.3em]">MORE THAN 185,000+ STREAMS</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.08] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-7xl">
            <span className="block">Catch every game,</span>
            <span className="grad-text block whitespace-nowrap pb-1">every show, live</span>
            <span className="mt-1 block text-[0.58em] leading-[1.3] tracking-wide text-white/90">— Yeah! IPTV USA in 4K &amp; 8K</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-200">
            57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <CtaPair dark />
          </div>
          <p className="mt-4">
            <Link href="/plans" className="text-sm font-bold text-white underline underline-offset-4 hover:text-gold-light">See plans &amp; prices →</Link>
          </p>
          <p className="mt-4 text-sm text-gray-300">✓ No card details needed &nbsp;•&nbsp; ✓ Try it free first &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
        </div>
        {/* TONIGHT ON TV — strip along the bottom of the hero */}
        <div className="relative border-t border-white/15 bg-slate-950/60 backdrop-blur" aria-label="Tonight on TV">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-4">
            <p className="text-xs font-bold tracking-[0.25em] text-gold-light">TONIGHT ON TV</p>
            {TONIGHT.map((t) => (
              <p key={t.ch + t.time} className="text-sm text-white">
                <span className="font-display font-bold text-gold-light">{t.time}</span>{' '}
                <span className="font-bold">{t.ch}</span>{' '}
                <span className="text-white/70">— {t.show}</span>
              </p>
            ))}
            <p className="text-xs text-white/60">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
          </div>
        </div>
        {/* CHANNEL MARQUEE */}
        <div className="relative overflow-hidden border-t border-white/10 bg-slate-950/80 py-3" aria-label="Channels">
          <div className="marquee-track gap-3">
            {[...CHANNELS, ...CHANNELS].map((c, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* TRIAL BAND + STATS */}
      <TrialBanner title="Try before you pay" text="Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced." />
      <section className="mx-auto max-w-7xl px-4 pb-12" aria-label="Service statistics">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Counter value={57000} suffix="+" label="Live channels" />
          <Counter value={185000} suffix="+" label="Movies &amp; series" />
          <Counter value={49000} suffix="+" label="Series in the library" />
          <Counter value={24} suffix="h" label="Free trial — no card needed" />
        </div>
      </section>

      {/* PRICING — compact 4-column grid */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Try it free first — <span className="grad-text">pay only when convinced</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every Subscribe button opens WhatsApp for instant activation.</p>
        <div className="mt-8"><PricingSection /></div>
      </section>

      {/* FEATURES — 2 columns (trust + why us, merged) */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
        <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2">
          {[
            ['Premium sports &amp; PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
            ['True 4K &amp; 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['No card details needed', 'Start the free trial with no payment information.'],
            ['Free remote installation', 'We help you set the service up on your device, free, over WhatsApp.'],
            ['WhatsApp support', 'Message us on WhatsApp for setup help and questions — including free remote installation.'],
            ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
          ].map(([t, d]) => (
            <div key={t} className="card p-6">
              <h3 className="text-lg text-slate-900" dangerouslySetInnerHTML={{ __html: t }} />
              <p className="mt-2 text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair />
        </div>
      </section>

      {/* INSTALL STEPS — numbered circles */}
      <section className="mx-auto max-w-5xl px-4 py-6">
        <StartGuide />
      </section>

      {/* LATEST GUIDES — cards with image tops */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className="text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair />
        </div>
      </section>
    </>
  );
}
