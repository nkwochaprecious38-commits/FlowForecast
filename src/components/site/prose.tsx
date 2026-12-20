import { PageHero } from './page-parts';
import { FinalCta } from './home-sections';

export function renderBlock(text: string) {
  // tiny markdown: "## Heading\nparagraph", **bold**, `code`
  const inline = (s: string) => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('`') ? <code key={i} className="rounded bg-mist px-1.5 py-0.5 text-[0.9em]">{p.slice(1, -1)}</code> : p);
  if (text.startsWith('## ')) { const [h, ...rest] = text.slice(3).split('\n'); return (<div key={h}><h2 className="mt-12 text-3xl font-bold">{h}</h2>{rest.map((r, i) => <p key={i} className="mt-4 text-lg leading-relaxed text-ink/80">{inline(r)}</p>)}</div>); }
  return <p key={text.slice(0, 30)} className="mt-5 text-lg leading-relaxed text-ink/80">{inline(text)}</p>;
}

export function LegalPage({ badge, title, updated, sections, note }: { badge: string; title: string; updated?: string; sections: [string, string][]; note?: string }) {
  return (
    <>
      <PageHero badge={badge} title={title} sub={updated ? `Last updated ${updated}` : ''} ctas={false} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          {note && <p className="mb-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{note}</p>}
          {sections.map(([h, b]) => <div key={h}><h2 className="mt-10 text-2xl font-bold">{h}</h2>{b.split('\n').map((p, i) => <p key={i} className="mt-3 leading-relaxed text-ink/80">{p}</p>)}</div>)}
        </div>
      </section>
    </>
  );
}
export { FinalCta };
