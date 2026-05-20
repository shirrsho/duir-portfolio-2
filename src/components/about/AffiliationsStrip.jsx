import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const affiliations = [
  'International Studies Association (ISA)',
  'British International Studies Association (BISA)',
  'SAARC Academic Network',
  'Asia-Pacific IR Consortium',
  'UN Academic Impact (UNAI)',
  'Association of Asian Studies (AAS)',
  'Bangladesh Political Science Association',
  'Global IR Initiative',
  'International Studies Association (ISA)',
  'British International Studies Association (BISA)',
  'SAARC Academic Network',
  'Asia-Pacific IR Consortium',
];

export default function AffiliationsStrip() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-20 bg-navy-900 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.p
          className="section-tag text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Affiliations & Memberships
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-navy-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-navy-900 to-transparent z-10" />

        <div className="flex animate-marquee whitespace-nowrap">
          {affiliations.map((a, i) => (
            <div
              key={`${a}-${i}`}
              className="flex items-center gap-6 mx-6 flex-shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
              <span className="font-inter text-sm text-white/40 font-medium">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
