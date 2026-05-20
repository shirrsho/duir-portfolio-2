import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function VisionMission() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-24 px-6 bg-ivory-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.p
          className="section-tag text-center mb-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          Our Guiding Principles
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              label: 'Vision',
              icon: '◈',
              text: 'To be the leading centre for international relations scholarship in South Asia — generating knowledge that is analytically rigorous, policy-relevant, and globally engaged, while remaining deeply rooted in the realities of the developing world.',
            },
            {
              label: 'Mission',
              icon: '◆',
              text: 'To educate future diplomats, scholars, and global citizens through interdisciplinary curricula, world-class research, and international partnerships. We cultivate critical thinkers who can navigate and shape the complex dynamics of the global order.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="relative p-10 bg-white rounded-xl border border-navy-900/8 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {/* Gold border left */}
              <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gold-500" />

              <p className="section-tag mb-4 pl-1">{item.label}</p>
              <p className="font-cormorant text-2xl md:text-3xl text-navy-900 leading-relaxed pl-1">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
