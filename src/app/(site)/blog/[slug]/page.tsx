import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { POSTS, postBySlug } from '@/lib/content';
import { PageHero } from '@/components/site/page-parts';
import { renderBlock } from '@/components/site/prose';
import { FinalCta } from '@/components/site/home-sections';

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBySlug((await params).slug); return p ? { title: p.title, description: p.excerpt } : {};
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug); if (!p) notFound();
  return (
    <>
      <PageHero badge={`${p.type} · ${p.read} read`} title={p.title} sub={p.excerpt} ctas={false} />
      <article className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-[720px] px-5 sm:px-8">{p.body.map(renderBlock)}<Link href="/blog" className="mt-14 inline-block font-semibold text-brand">← All resources</Link></div></article>
      <FinalCta />
    </>
  );
}
