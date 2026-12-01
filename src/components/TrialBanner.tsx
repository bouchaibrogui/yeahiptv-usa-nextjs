import Link from 'next/link';
import CtaPair from './CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-2xl bg-navy-dark p-8 text-center shadow-xl">
        <p className="text-sm font-bold tracking-[0.25em] text-gold-light">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-3xl font-bold text-white">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">{text}</p>
        <div className="mx-auto mt-6 max-w-md">
          <CtaPair dark />
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Prefer to compare first? <Link href="/plans" className="font-bold text-gold-light">See all plans &amp; prices</Link> — every card has Buy Now on top and the free trial underneath.
        </p>
        <p className="mt-3 text-xs text-slate-400">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Try it free first &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
