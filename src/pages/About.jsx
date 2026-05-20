import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import TimelineSection from '../components/about/TimelineSection';
import VisionMission from '../components/about/VisionMission';
import LeadershipCard from '../components/about/LeadershipCard';
import AffiliationsStrip from '../components/about/AffiliationsStrip';

export default function About() {
  return (
    <PageTransition>
      <PageHero
        tag="Our Story"
        title={<>About the<br />Department</>}
        subtitle="From a fledgling post-independence academic unit to one of South Asia's most respected centres for international studies — seven decades of intellectual excellence."
      />
      <TimelineSection />
      <VisionMission />
      <LeadershipCard />
      <AffiliationsStrip />
    </PageTransition>
  );
}
