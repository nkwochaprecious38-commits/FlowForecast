import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SOLUTIONS, solutionBySlug } from '@/lib/content';
import { SolutionPage } from '@/components/site/solution-page';

export const dynamicParams = false;
const list = SOLUTIONS.filter((s) => s.group !== "Roles");
export function generateStaticParams() { return list.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = solutionBySlug((await params).slug); return s ? { title: s.nav, description: s.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug); if (!s || s.group === 'Roles') notFound();
  return <SolutionPage s={s} />;
}
