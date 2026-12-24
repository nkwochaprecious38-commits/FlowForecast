'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { PRODUCTS, SOLUTIONS, solutionHref } from '@/lib/content';
import { createClient } from '@/lib/supabase/client';
import { Btn } from './ui';

const RESOURCES = [
  { href: '/blog', t: 'Blog & Guides', d: 'Practical AR and cash-flow writing' },
  { href: '/tools/roi-calculator', t: 'ROI Calculator', d: 'Estimate working capital unlocked' },
  { href: '/tools/dso-calculator', t: 'DSO Calculator', d: 'Count-back and simple DSO' },
  { href: '/tools/ar-team-sizing', t: 'AR Team Sizing', d: 'Collector capacity estimate' },
  { href: '/compare', t: 'Compare', d: 'FlowForecast vs spreadsheets and ERP' },
  { href: '/help', t: 'Help Center', d: 'Docs for every module' },
];

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    const sb = createClient();
    sb.auth.getSession().then(({ data }) => setSignedIn(!!data.session));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSignedIn(!!s));
    return () => { window.removeEventListener('scroll', on); sub.subscription.unsubscribe(); };
  }, []);
  const pathname = usePathname();
  useEffect(() => { setMobile(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; }, [mobile]);

  const trigger = 'flex items-center gap-1.5 text-[15px] text-white/90 hover:text-white transition-colors py-2';
  const group = (id: string) => ({ onMouseEnter: () => setOpen(id), onMouseLeave: () => setOpen(null) });

  return (
    <>
    <header className={clsx('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled || mobile ? 'bg-night/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent')}>
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="FlowForecast home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.png" alt="FlowForecast" className="h-[58px] w-auto" />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" onMouseLeave={() => setOpen(null)}>
          <div className="relative" {...group('o2c')}>
            <button className={trigger} aria-haspopup="true" aria-expanded={open === 'o2c'}>Order-to-Cash <ChevronDown className="h-3.5 w-3.5 opacity-60" /></button>
            <div className={clsx('absolute left-1/2 top-full w-[860px] -translate-x-1/2 pt-3 transition-all duration-200', open === 'o2c' ? 'visible opacity-100' : 'invisible translate-y-1 opacity-0')}>
              <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-8 rounded-2xl border border-white/10 bg-[#101a21] p-7 shadow-2xl">
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Products</p>
                  <div className="space-y-1">
                    {PRODUCTS.map((p) => (
                      <Link key={p.slug} href={`/product/${p.slug}`} onClick={() => setOpen(null)} className="block rounded-lg p-2.5 hover:bg-white/5">
                        <span className="block text-[15px] font-medium text-white">{p.name}</span>
                        <span className="block text-[13px] text-[#8fa1ad]">{p.short}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Solutions</p>
                  {SOLUTIONS.filter((s) => s.group === 'Outcomes').map((s) => (
                    <Link key={s.slug} href={solutionHref(s)} onClick={() => setOpen(null)} className="block rounded-lg px-2.5 py-2 text-[15px] text-white/90 hover:bg-white/5">{s.nav}</Link>
                  ))}
                </div>
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">By role &amp; industry</p>
                  {SOLUTIONS.filter((s) => s.group !== 'Outcomes').map((s) => (
                    <Link key={s.slug} href={solutionHref(s)} onClick={() => setOpen(null)} className="block rounded-lg px-2.5 py-2 text-[15px] text-white/90 hover:bg-white/5">{s.nav}</Link>
                  ))}
                  <Link href="/integrations" onClick={() => setOpen(null)} className="mt-2 block rounded-lg border-t border-white/10 px-2.5 pb-2 pt-3 text-[15px] text-white/90 hover:text-brand">Integrations →</Link>
                </div>
              </div>
            </div>
          </div>
          <Link href="/pricing" className={trigger}>Pricing</Link>
          <div className="relative" {...group('res')}>
            <button className={trigger} aria-haspopup="true" aria-expanded={open === 'res'}>Resources <ChevronDown className="h-3.5 w-3.5 opacity-60" /></button>
            <div className={clsx('absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 transition-all duration-200', open === 'res' ? 'visible opacity-100' : 'invisible translate-y-1 opacity-0')}>
              <div className="rounded-2xl border border-white/10 bg-[#101a21] p-3 shadow-2xl">
                {RESOURCES.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setOpen(null)} className="block rounded-lg p-3 hover:bg-white/5">
                    <span className="block text-[15px] font-medium text-white">{r.t}</span>
                    <span className="block text-[13px] text-[#8fa1ad]">{r.d}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/about" className={trigger}>About</Link>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          {signedIn ? (
            <Btn href="/app" size="sm">Open dashboard</Btn>
          ) : (
            <>
              <Link href="/login" className="text-[15px] text-white/90 hover:text-white">Sign in</Link>
              <Btn href="/signup" size="sm">Get Started</Btn>
            </>
          )}
        </div>

        <button className="text-white lg:hidden" onClick={() => setMobile((v) => !v)} aria-label="Toggle menu" aria-expanded={mobile}>
          {mobile ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

    </header>
      {mobile && (
        <div className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-night px-6 pb-12 pt-4 lg:hidden" role="dialog" aria-label="Site menu">
          {[{ t: 'Products', items: PRODUCTS.map((p) => ({ h: `/product/${p.slug}`, l: p.name })) },
            { t: 'Solutions', items: SOLUTIONS.map((s) => ({ h: solutionHref(s), l: s.nav })) },
            { t: 'Resources', items: RESOURCES.map((r) => ({ h: r.href, l: r.t })) }].map((g) => (
            <details key={g.t} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-medium text-white">{g.t}<ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" /></summary>
              <div className="pb-4 pl-1">{g.items.map((i) => <Link key={i.h} href={i.h} onClick={() => setMobile(false)} className="block py-2.5 text-[#b4c2cc]">{i.l}</Link>)}</div>
            </details>
          ))}
          {[['/pricing', 'Pricing'], ['/integrations', 'Integrations'], ['/blog', 'Blog'], ['/about', 'About'], ['/contact', 'Contact']].map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setMobile(false)} className="block border-b border-white/10 py-4 text-lg font-medium text-white">{l}</Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            {signedIn ? <Btn href="/app" size="lg">Open dashboard</Btn> : (<><Btn href="/signup" size="lg">Get Started</Btn><Btn href="/login" variant="ghost" size="lg">Sign in</Btn></>)}
          </div>
        </div>
      )}
    </>
  );
}
