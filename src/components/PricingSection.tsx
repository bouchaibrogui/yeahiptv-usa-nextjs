'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS } from '@/lib/site';
import CtaPair from './CtaPair';

function Crown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3 17h18M4 17l-1.2-8L8 13l4-7 4 7 5.2-4L20 17" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ name, price, perMonth, baseMonthly, features, badge }: {
  name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  return (
    <article className={`card relative flex flex-col p-5 ${badge === 'MOST POPULAR' ? 'pulse-glow border-brand/60' : ''}`}>
      {badge === 'MOST POPULAR' ? (
        <span className="grad-btn absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold">
          <Crown />MOST POPULAR
        </span>
      ) : badge ? (
        <span className="absolute right-3 top-3 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-brand-dark">{badge}</span>
      ) : null}
      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">{name}</h3>
      {perMonth && <p className="mt-1 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
      <p className="mt-3 flex items-start text-slate-900">
        <span className="mt-2 text-lg font-bold">$</span>
        <span className="font-display text-5xl font-bold leading-none">{whole}</span>
        <span className="mt-2 text-lg font-bold">.{cents}</span>
      </p>
      <ul className="mt-5 flex-1 space-y-1.5 text-sm text-slate-600">
        {features.map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      {/* Stacked CTA pair: BUY on top, FREE TRIAL directly underneath. */}
      <CtaPair className="mt-5" buyLabel="Buy Now" trialLabel="Start Free Trial" />
      <p className="mt-3 text-center text-xs text-slate-500">
        Try free for 24 hours first — no card needed — or buy now. Both are one click.
      </p>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border border-slate-300 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={premium}><Crown />PREMIUM</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
