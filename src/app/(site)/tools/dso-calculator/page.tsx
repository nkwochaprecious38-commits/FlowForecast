import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { DsoTool } from '@/components/site/tools';
import { FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'DSO calculator' };
export default function Page() {
  return (<><PageHero badge="Tool" title="DSO calculator" accent="" sub="Calculate simple and best-possible DSO from your receivables." ctas={false} /><section className="bg-white py-20"><div className="mx-auto max-w-[1100px] px-5 sm:px-8"><DsoTool /></div></section><FinalCta /></>);
}
