import { Hero } from '@/components/site/hero';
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
