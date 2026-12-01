'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { TRIAL_LINK } from '@/lib/site';
import CtaPair from './CtaPair';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/blog', label: 'BLOG' },
  { href: '/about', label: 'ABOUT' },
  { href: '/installation-help', label: 'SETUP HELP' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // On the homepage the header sits transparent over the full-bleed hero;
  // on every other page it is a solid dark-navy bar.
  const onHero = pathname === '/';
  return (
    <header className={onHero ? 'absolute inset-x-0 top-0 z-50' : 'sticky top-0 z-50 border-b border-white/10 bg-navy-dark/95 backdrop-blur'}>
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center rounded-full bg-white px-3 py-1.5 shadow-lg" aria-label="Yeah! IPTV USA home">
          <Image src="/logo-yeahusa.svg" alt="Yeah! IPTV USA logo" width={190} height={43} className="h-9 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-6 pt-3 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-semibold tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] ${
                pathname === n.href ? 'text-gold-light' : 'text-white/90 hover:text-white'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden w-44 shrink-0 sm:block">
          <CtaPair small dark buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="mt-1 shrink-0 rounded-md border border-white/40 px-3 py-2 text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-navy-dark/95 px-4 py-3 backdrop-blur lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-white/90">
              {n.label}
            </Link>
          ))}
          <div className="mt-3 max-w-xs">
            <CtaPair small dark buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
          </div>
        </nav>
      )}
    </header>
  );
}
