'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import clsx from 'clsx';
import { LayoutDashboard, FileText, Users, Mail, Banknote, LineChart, MessageSquare, CreditCard, Settings, Menu, X, LogOut } from 'lucide-react';

const NAV = [
  { href: '/app', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/app/invoices', label: 'Invoices', icon: FileText },
  { href: '/app/customers', label: 'Customers', icon: Users },
  { href: '/app/collections', label: 'Collections', icon: Mail },
  { href: '/app/payments', label: 'Cash Application', icon: Banknote },
  { href: '/app/forecast', label: 'Forecast', icon: LineChart },
  { href: '/app/assistant', label: 'AI Assistant', icon: MessageSquare },
];
const NAV2 = [{ href: '/app/billing', label: 'Billing', icon: CreditCard }, { href: '/app/settings', label: 'Settings', icon: Settings }];

export function AppShell({ children, email, name, planName, used, limit }: { children: React.ReactNode; email: string; name: string; planName: string; used: number; limit: number }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const link = (n: (typeof NAV)[number] & { exact?: boolean }) => {
    const active = n.exact ? path === n.href : path.startsWith(n.href);
    return (
      <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={clsx('flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition', active ? 'bg-brand text-white' : 'text-[#b4c2cc] hover:bg-white/5 hover:text-white')}>
        <n.icon className="h-[18px] w-[18px]" />{n.label}
      </Link>
    );
  };
  const side = (
    <div className="flex h-full flex-col bg-night p-4 text-white">
      <Link href="/" className="mb-6 block px-2 pt-2">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo-dark.png" alt="FlowForecast" className="h-11 w-auto" /></Link>
      <nav className="space-y-1">{NAV.map(link)}</nav>
      <div className="mt-6 space-y-1 border-t border-white/10 pt-6">{NAV2.map(link)}</div>
      <div className="mt-auto rounded-xl border border-white/10 bg-card-dark p-4">
        <div className="flex items-center justify-between text-xs"><span className="font-semibold uppercase tracking-wider text-brand">{planName} plan</span><span className="text-[#8fa1ad]">{used}/{limit} AI</span></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className={clsx('h-full rounded-full', pct > 90 ? 'bg-amber-400' : 'bg-brand')} style={{ width: `${pct}%` }} /></div>
        <p className="mt-3 truncate text-[13px] text-white">{name || email}</p><p className="truncate text-xs text-[#6f808c]">{email}</p>
        <form action="/auth/signout" method="post" className="mt-3"><button className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 py-2 text-[13px] font-medium text-white transition hover:bg-white/10"><LogOut className="h-4 w-4" />Sign out</button></form>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-[#f6f8fa]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">{side}</aside>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-ink/10 bg-white px-4 lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="FlowForecast" className="h-9 w-auto" />
        <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></button>
      </header>
      {open && (<div className="fixed inset-0 z-40 lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} /><div className="absolute inset-y-0 left-0 w-72"><button onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 text-white" aria-label="Close menu"><X className="h-6 w-6" /></button>{side}</div></div>)}
      <main className="lg:pl-64"><div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-8 sm:py-10">{children}</div></main>
    </div>
  );
}
