import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const events = [
  {
    year: '1947',
    title: 'Department Founded',
    body: 'Established in the wake of Partition, the department became one of the first IR programmes in South Asia, reflecting the new nation\'s need for trained diplomats.',
  },
  {
    year: '1955',
    title: 'First Graduate Cohort',
    body: 'The inaugural batch of Master\'s graduates went on to serve in Pakistan\'s foreign service, setting a precedent for policy-oriented scholarship.',
  },
  {
    year: '1971',
    title: 'Birth of Bangladesh',
    body: 'Faculty and students played a pivotal role in the Liberation War, with several alumni serving as key diplomats in securing international recognition for Bangladesh.',
  },
  {
    year: '1985',
    title: 'Research Centre Established',
    body: 'The Centre for South Asian Studies (CSAS) was founded, producing policy-relevant research that influenced regional diplomacy throughout the decade.',
  },
  {
    year: '2001',
    title: 'International Partnerships',
    body: 'First formal MOU signed with an overseas university, inaugurating an era of academic exchange and collaborative research with global institutions.',
  },
  {
    year: '2010',
    title: 'PhD Programme Launch',
    body: 'The doctoral programme was expanded to include full-time research fellowships, attracting scholars from across South and Southeast Asia.',
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    body: 'Launched online and hybrid teaching infrastructure, partnering with global e-learning platforms to make world-class IR education accessible.',
  },
  {
    year: '2026',
    title: 'Global Rankings Recognition',
    body: 'The department receives its first citation in QS Subject Rankings for Politics & International Studies, marking a milestone in global academic standing.',
  },
];

export default function TimelineSection() {
  const [active, setActive] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Our History</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
            Seven Decades of Excellence
          </h2>
        </motion.div>

        {/* Horizontal scroll timeline */}
        <div className="relative">
          {/* Track line */}
          <div className="absolute top-7 left-0 right-0 h-px bg-navy-900/10" />

          <motion.div
            className="flex gap-0 overflow-x-auto pb-6 hide-scrollbar"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {events.map((event, i) => (
              <motion.div
                key={event.year}
                className="flex-shrink-0 w-48 md:w-56 pr-4"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              >
                {/* Dot */}
                <button
                  className="relative w-full"
                  onClick={() => setActive(active === i ? null : i)}
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 transition-all duration-300 mb-6 ${
                      active === i
                        ? 'bg-gold-500 border-gold-500 scale-125'
                        : 'bg-white border-navy-900/30 hover:border-gold-500'
                    }`}
                  />

                  <p className="font-playfair text-2xl font-bold text-navy-900 text-left">
                    {event.year}
                  </p>
                  <p
                    className={`font-inter text-sm font-semibold mt-1 text-left transition-colors ${
                      active === i ? 'text-gold-500' : 'text-navy-900/70'
                    }`}
                  >
                    {event.title}
                  </p>
                </button>

                {/* Expand on active */}
                <motion.div
                  animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden mt-3"
                >
                  <p className="font-inter text-xs text-navy-900/55 leading-relaxed pr-2">
                    {event.body}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <p className="font-inter text-xs text-navy-900/30 mt-4">
          Click any milestone to expand details →
        </p>
      </div>
    </section>
  );
}
