import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import ResearchCentres from '../components/research/ResearchCentres';
import PublicationsList from '../components/research/PublicationsList';
import ConferencesList from '../components/research/ConferencesList';
import GlobalMap from '../components/research/GlobalMap';

export default function Research() {
  return (
    <PageTransition>
      <PageHero
        tag="Research & Impact"
        title={<>Research &<br />Global Footprint</>}
        subtitle="From the Bay of Bengal to Brussels — our scholarship shapes policy, sparks debate, and connects Bangladesh to the world's intellectual centres."
      />
      <ResearchCentres />
      <GlobalMap />
      <PublicationsList />
      <ConferencesList />
    </PageTransition>
  );
}
