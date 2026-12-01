'use client';

import { useState } from 'react';
import { DEVICES } from '@/lib/site';
import CtaPair from './CtaPair';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${selected.id === d.id ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="card p-6" aria-label="Step-by-step guide">
          <p className="text-xs font-bold tracking-widest text-brand-dark">RECOMMENDED APP: {selected.app.toUpperCase()}</p>
          <h2 className="mt-2 text-2xl text-slate-900">{selected.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{selected.note}</p>
          <ol className="mt-5 space-y-3">
            {selected.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand-light to-brand font-display font-bold text-ink">{i + 1}</span>
                <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-6 max-w-sm">
            <CtaPair buyLabel="BUY NOW" trialLabel="GET FREE HELP ON WHATSAPP" />
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center text-3xl font-bold text-slate-900">Installation — easier than ever</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="card p-6"><h3 className="text-lg text-slate-900">Free remote installation</h3><p className="mt-2 text-sm text-slate-500">Send your MAC address or device IP — we set everything up for you in a few minutes.</p></div>
          <div className="card p-6"><h3 className="text-lg text-slate-900">Works on all devices</h3><p className="mt-2 text-sm text-slate-500">Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.</p></div>
          <div className="card p-6"><h3 className="text-lg text-slate-900">WhatsApp support</h3><p className="mt-2 text-sm text-slate-500">Stuck on a step? Send a message on WhatsApp and we will help you get set up.</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <CtaPair trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" />
        </div>
      </section>
    </>
  );
}
