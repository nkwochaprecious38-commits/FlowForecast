'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import clsx from 'clsx';

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={clsx('reveal', className)} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Btn({ href, children, variant = 'primary', className, size = 'md' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'ghost' | 'dark' | 'light'; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 whitespace-nowrap';
  const sizes = { sm: 'h-10 px-5 text-sm', md: 'h-12 px-7 text-[15px]', lg: 'h-14 px-9 text-base' };
  const v = {
    primary: 'bg-brand text-white hover:bg-brand-600 glow-btn hover:-translate-y-0.5',
    ghost: 'border border-white/25 text-white hover:bg-white/10',
    dark: 'bg-navy text-white hover:bg-[#1f2d37]',
    light: 'border border-ink/15 text-ink hover:bg-ink/5',
  }[variant];
  return <Link href={href} className={clsx(base, sizes[size], v, className)}>{children}</Link>;
}

export const Arrow = () => <ArrowRight className="h-4 w-4" />;

export function SectionHead({ eyebrow, title, accent, sub, dark, center = true, className }: { eyebrow?: string; title: React.ReactNode; accent?: string; sub?: React.ReactNode; dark?: boolean; center?: boolean; className?: string }) {
  return (
    <div className={clsx(center && 'text-center mx-auto', 'max-w-3xl', className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={clsx('text-[2.2rem] sm:text-5xl font-bold leading-[1.08] tracking-tight', dark ? 'text-white' : 'text-ink')}>
        {title} {accent && <span className="text-brand">{accent}</span>}
      </h2>
      {sub && <p className={clsx('mt-5 text-lg leading-relaxed', dark ? 'text-[#a0b0bc]' : 'text-muted')}>{sub}</p>}
    </div>
  );
}

export function Accordion({ items, tagged }: { items: { tag?: string; q: string; a: string }[]; tagged?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center gap-5 py-5 text-left">
            {tagged && it.tag && <span className="hidden w-24 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-muted sm:block">{it.tag}</span>}
            <span className="flex-1 text-lg font-medium">{it.q}</span>
            <Plus className={clsx('h-5 w-5 shrink-0 text-muted transition-transform', open === i && 'rotate-45')} />
          </button>
          <div className={clsx('grid transition-all duration-300', open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]')}>
            <p className={clsx('overflow-hidden text-muted leading-relaxed', tagged && 'sm:pl-[116px]')}>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
