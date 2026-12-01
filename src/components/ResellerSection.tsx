'use client';

import { useState } from 'react';
import { waLink } from '@/lib/site';

const RESELLER = {
  Basic: [
    { credits: 12, months: '12 months', price: 20 },
    { credits: 120, months: '120 months', price: 200 },
    { credits: 240, months: '240 months', price: 400 },
  ],
  Premium: [
    { credits: 12, months: '12 months', price: 40 },
    { credits: 120, months: '120 months', price: 400 },
    { credits: 240, months: '240 months', price: 800 },
  ],
};

const PREMIUM_FEATURES = [
  'Full HD / 4K quality',
  '57,000+ channels',
  '185,000+ movies & 49,000+ series',
  'All sports & PPV',
  'Priority anti-freeze servers',
  'White-label system for sub-resellers',
  'WhatsApp support',
];

export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // credit prices; the inactive tier is CSS-hidden + aria-hidden.
  const packsGrid = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {packs.map((p) => (
          <article key={`${tier}-${p.credits}`} className="card p-6 text-center">
            <p className="font-display text-4xl font-bold text-slate-900">{p.credits} credits</p>
            <p className="mt-1 text-slate-600">= {p.months}</p>
            <p className="mt-3 font-display text-3xl font-bold grad-text">${p.price}</p>
            <a
              href={waLink(`Hello Yeah! IPTV USA, I want to order ${p.credits} ${tier} reseller credits ($${p.price}).`)}
              className="grad-btn mt-5 block rounded-full px-4 py-3 text-sm font-bold"
            >
              ORDER {p.credits} CREDITS
            </a>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-3">
        <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
        <button onClick={() => setPremium(true)} className={`rounded-full px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`} aria-pressed={premium}>PREMIUM</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {packsGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {packsGrid(false)}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">Minimum order: 120 credits on either panel. 1 credit = 1 month = 1 device.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center text-2xl text-slate-900">Premium panel features</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {PREMIUM_FEATURES.map((f) => <li key={f} className="card px-4 py-3 text-sm text-slate-700">✓ {f}</li>)}
          </ul>
        </section>
      )}
    </>
  );
}
