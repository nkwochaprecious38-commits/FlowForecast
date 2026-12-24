import { Hero } from '@/components/site/hero';
import { TeamPortraits } from '@/components/site/art';
import { Reveal } from '@/components/site/ui';
import * as S from '@/components/site/home-sections';

export default function Home() {
  return (
    <>
      <Hero />
      <S.Marquee />
      <S.Problem />
      <S.OldVsNew />
      <S.DayInLife />
      <S.Agents />
      <S.ConnectedSystem />
      <S.TrackRecord />
      <S.Outcomes />
      <S.Spotlight />
      <section className="bg-white py-20"><div className="mx-auto grid max-w-[1000px] items-center gap-10 px-5 sm:px-8 md:grid-cols-2"><Reveal><p className="eyebrow">Built for people</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Less chasing. More time for the conversations that matter.</h2><p className="mt-4 text-lg text-muted">FlowForecast handles the repetitive receivables work so finance teams can spend their day on customers and decisions.</p></Reveal><Reveal><TeamPortraits className="mx-auto max-w-[400px]" /></Reveal></div></section>
      <S.SecurityBadges />
      <S.GetStarted />
      <S.RoiSection />
      <S.IntegrationsSection />
      <S.FaqSection />
      <S.ResourcesSection />
      <S.FinalCta />
    </>
  );
}
