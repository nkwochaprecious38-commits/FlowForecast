import Link from 'next/link';
import { PRODUCTS, SOLUTIONS, solutionHref, INTEGRATIONS } from '@/lib/content';
import { Btn } from './ui';
import { NewsletterForm } from './forms';

const col = (title: string, links: [string, string][]) => (
  <div>
    <h3 className="mb-4 font-sans text-sm font-semibold text-white">{title}</h3>
    <ul className="space-y-2.5">{links.map(([h, l]) => <li key={h + l}><Link href={h} className="text-[14px] text-[#8fa1ad] transition-colors hover:text-white">{l}</Link></li>)}</ul>
  </div>
);

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-20 sm:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-14 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">Ready to turn revenue into cash, faster?</h2>
          <div className="flex flex-wrap gap-3"><Btn href="/signup">Get Started</Btn><Btn href="/login" variant="ghost">Sign in</Btn></div>
        </div>
        <div className="mb-12">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f808c]">Integrations</p>
          <div className="flex flex-wrap gap-2.5">
            {INTEGRATIONS.map((i) => (
              <span key={i.name} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] text-[#b4c2cc]">
                <span className="h-2 w-2 rounded-full" style={{ background: i.color }} />{i.name}{i.status === 'Roadmap' && <em className="not-italic text-[#6f808c]">· planned</em>}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {col('Products', [...PRODUCTS.map((p) => [`/product/${p.slug}`, p.name] as [string, string]), ['/integrations', 'Integrations']])}
          {col('Solutions', SOLUTIONS.map((s) => [solutionHref(s), s.nav] as [string, string]))}
          {col('Resources', [['/blog', 'Blog'], ['/tools/roi-calculator', 'ROI Calculator'], ['/tools/dso-calculator', 'DSO Calculator'], ['/tools/ar-team-sizing', 'AR Team Sizing'], ['/compare', 'Compare'], ['/help', 'Help Center'], ['/pricing', 'Pricing']])}
          {col('Company', [['/about', 'About'], ['/contact', 'Contact'], ['/security', 'Security'], ['/ai-info', 'AI Info'], ['/login', 'Sign in'], ['/signup', 'Get Started'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Service'], ['/cookies', 'Cookie Policy']])}
        </div>
        <div className="mt-14 rounded-2xl border border-white/10 bg-card-dark/60 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div><h3 className="text-2xl font-bold">Stay in the loop on cash-flow automation</h3><p className="mt-1 text-[#8fa1ad]">Product updates, AR guides and benchmarks. Unsubscribe anytime.</p></div>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 text-[13px] text-[#6f808c] sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-dark.png" alt="FlowForecast" className="h-10 w-auto" />
            <span>© {new Date().getFullYear()} FlowForecast. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Row-level security', 'Private storage', 'Server-side secrets'].map((b) => <span key={b} className="rounded border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-wider text-[#8fa1ad]">{b}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
