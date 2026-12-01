import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY } from '@/lib/site';
import CtaPair from './CtaPair';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center">
        <h2 className="text-2xl font-bold text-white">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.</p>
        <div className="mx-auto mt-6 max-w-md">
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE 24-HOUR TRIAL" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-full bg-white px-3 py-1.5">
            <Image src="/logo-yeahusa.svg" alt="Yeah! IPTV USA logo" width={190} height={43} className="h-9 w-auto" loading="lazy" />
          </span>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Yeah! IPTV USA review and setup guide — a premium IPTV subscription with 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/about" className="hover:text-white">About Yeah! IPTV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-bold text-white">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/install" className="hover:text-white">Installation guide</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K Media TV</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold text-white">Contact us</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><a href={TRIAL_LINK} className="hover:text-white">WhatsApp — free trial</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © 2026 Yeah! IPTV USA. All rights reserved. Not affiliated with Yeah! IPTV — an independent review and setup guide.
      </div>
    </footer>
  );
}
