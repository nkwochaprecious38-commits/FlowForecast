import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { RoiCalculator } from '@/components/site/roi';
import { FinalCta } from '@/components/site/home-sections';
export const metadata: Metadata = { title: 'ROI Calculator' };
export default function Page() {
  return (<><PageHero badge="Tool" title="ROI" accent="calculator." sub="Estimate the working capital and labour savings from reducing DSO." ctas={false} /><section className="bg-white py-20"><div className="mx-auto max-w-[1100px] px-5 sm:px-8"><RoiCalculator /></div></section><FinalCta /></>);
}
