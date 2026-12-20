import type { Metadata } from 'next';
import { Check, Minus } from 'lucide-react';
import { PageHero } from '@/components/site/page-parts';
import { Reveal, SectionHead } from '@/components/site/ui';
import { FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'Compare' };

const rows: [string, 0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2][] = [
  ['Aging and DSO on demand', 1, 2, 2],
  ['Risk-ranked collections worklist', 0, 0, 2],
  ['AI-drafted follow-ups', 0, 0, 2],
  ['Promise-to-pay tracking from replies', 0, 1, 2],
  ['Explainable payment matching', 0, 1, 2],
  ['Behaviour-based 13-week forecast', 0, 0, 2],
  ['Plain-English questions over live data', 0, 0, 2],
  ['Sign-up to insight in minutes', 2, 0, 2],
];
const cell = (v: 0 | 1 | 2) => v === 2 ? <Check className="mx-auto h-5 w-5 text-brand" /> : v === 1 ? <span className="text-[12px] font-semibold text-muted">Partial</span> : <Minus className="mx-auto h-5 w-5 text-ink/20" />;

export default function Compare() {
  return (
    <>
      <PageHero badge="Compare" title="FlowForecast vs." accent="the alternatives." sub="A fair look at spreadsheets, ERP-native collections modules and a dedicated AR workspace." />
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Reveal><SectionHead eyebrow="Capabilities" title="Where each approach fits" sub="Spreadsheets are flexible. ERP modules are integrated. FlowForecast adds prioritisation, AI assistance and forecasting." /></Reveal>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-ink/10">
            <table className="w-full min-w-[640px] text-left"><thead><tr className="bg-mist text-[12px] uppercase tracking-wider text-muted"><th className="p-4">Capability</th><th className="p-4 text-center">Spreadsheets</th><th className="p-4 text-center">ERP module</th><th className="p-4 text-center text-brand">FlowForecast</th></tr></thead>
              <tbody>{rows.map(([l, a, b, c]) => <tr key={l} className="border-t border-ink/5"><td className="p-4 font-medium">{l}</td><td className="p-4 text-center">{cell(a)}</td><td className="p-4 text-center">{cell(b)}</td><td className="bg-ice/40 p-4 text-center">{cell(c)}</td></tr>)}</tbody></table>
          </div>
          <p className="mt-6 text-sm text-muted">&ldquo;Partial&rdquo; means commonly possible with manual effort or configuration. Capabilities vary by ERP and by how a team has set up its spreadsheets.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
