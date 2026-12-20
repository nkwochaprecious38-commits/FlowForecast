import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { TeamSizingTool } from '@/components/site/tools';
import { FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'AR team sizing' };
export default function Page() {
  return (<><PageHero badge="Tool" title="AR team sizing" accent="" sub="Estimate how many collectors your invoice volume needs." ctas={false} /><section className="bg-white py-20"><div className="mx-auto max-w-[1100px] px-5 sm:px-8"><TeamSizingTool /></div></section><FinalCta /></>);
}
