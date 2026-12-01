import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * Stacked CTA pair — the only CTA group allowed on the site.
 * BUY always on top, FREE TRIAL directly underneath, same width.
 * Buy opens BUY_LINK, Trial opens TRIAL_LINK. Never show only one.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START MY FREE 24-HOUR TRIAL',
  className = '',
  dark = false,
  small = false,
}: {
  buyLabel?: string;
  trialLabel?: string;
  className?: string;
  /** true when placed on a dark background (trial button becomes white outline) */
  dark?: boolean;
  small?: boolean;
}) {
  const pad = small ? 'px-4 py-2 text-sm' : 'px-6 py-3 text-sm';
  return (
    <div className={`flex w-full flex-col gap-2.5 ${className}`}>
      <a href={BUY_LINK} className={`grad-btn block w-full rounded-full text-center font-bold ${pad}`}>
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`block w-full rounded-full border text-center font-bold ${pad} ${
          dark
            ? 'border-white/50 text-white hover:bg-white/10'
            : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
