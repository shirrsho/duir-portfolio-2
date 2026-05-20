import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import ProgramTabs from '../components/programs/ProgramTabs';
import AdmissionFlow from '../components/programs/AdmissionFlow';
import ScholarshipCard from '../components/programs/ScholarshipCard';

export default function Programs() {
  return (
    <PageTransition>
      <PageHero
        tag="Academic Offerings"
        title={<>Academic<br />Programs</>}
        subtitle="Rigorous, globally-informed degrees designed to equip you for leadership in diplomacy, policy, and international affairs."
      />
      <ProgramTabs />
      <AdmissionFlow />
      <ScholarshipCard />
    </PageTransition>
  );
}
