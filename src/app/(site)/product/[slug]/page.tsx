import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, productBySlug, FAQ as _F } from '@/lib/content';
import { PageHero, Crumbs, StatStrip, NumberedFeatures, CardGrid, Steps, RelatedProducts } from '@/components/site/page-parts';
import { Accordion, Reveal, SectionHead } from '@/components/site/ui';
import { FinalCta, IntegrationsSection } from '@/components/site/home-sections';

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug); return p ? { title: p.name, description: p.sub } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug); if (!p) notFound();
  return (
    <>
      <PageHero badge={p.badge} title={p.headline} accent={p.accent} sub={p.sub}><StatStrip stats={p.stats} /></PageHero>
      <Crumbs items={[['Home', '/'], ['Platform'], [p.name]]} />
      <NumberedFeatures eyebrow="Features" title={`How ${p.name} works`} items={p.features} />
      <CardGrid eyebrow="Use cases" title="Where teams use it" items={p.useCases} />
      <Steps items={p.steps} />
      <IntegrationsSection />
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8"><Reveal><SectionHead eyebrow="FAQ" title={`${p.name}: common questions`} /></Reveal><Reveal className="mt-12"><Accordion items={p.faq} /></Reveal></div>
      </section>
      <RelatedProducts slugs={p.related} all={PRODUCTS} />
      <FinalCta />
    </>
  );
}
