import PageTransition from '../components/ui/PageTransition';
import HeroSection from '../components/home/HeroSection';
import StatisticsSection from '../components/home/StatisticsSection';
import PillarsSection from '../components/home/PillarsSection';
import NewsSection from '../components/home/NewsSection';
import AlumniSpotlight from '../components/home/AlumniSpotlight';
import WorldMapTeaser from '../components/home/WorldMapTeaser';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <StatisticsSection />
      <PillarsSection />
      <NewsSection />
      <AlumniSpotlight />
      <WorldMapTeaser />
      <CTABanner />
    </PageTransition>
  );
}
