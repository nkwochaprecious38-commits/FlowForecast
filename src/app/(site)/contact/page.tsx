import type { Metadata } from 'next';
import { PageHero } from '@/components/site/page-parts';
import { ContactForm } from '@/components/site/forms';
export const metadata: Metadata = { title: 'Contact' };
export default function Contact() {
  return (
    <>
      <PageHero badge="Contact" title="Talk to the" accent="team." sub="Questions about the product, pricing or a connector you need? Send us a note." ctas={false} />
      <section className="bg-white py-20"><div className="mx-auto max-w-[640px] px-5 sm:px-8"><ContactForm /></div></section>
    </>
  );
}
