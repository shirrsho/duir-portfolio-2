import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const stats = [
  { value: 1947, suffix: '', label: 'Year Founded', prefix: '' },
  { value: 12000, suffix: '+', label: 'Alumni Worldwide', prefix: '' },
  { value: 45, suffix: '+', label: 'International Partners', prefix: '' },
  { value: 6, suffix: '', label: 'Active Research Centres', prefix: '' },
];

export default function StatisticsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="bg-ivory-50 py-20 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-navy-900/8 rounded-2xl overflow-hidden border border-navy-900/8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-ivory-50 px-8 py-10 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div className="font-playfair text-4xl md:text-5xl font-bold text-navy-800 mb-2">
                {stat.prefix}
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.2}
                    delay={i * 0.12}
                    separator=","
                  />
                ) : (
                  '0'
                )}
                <span className="text-gold-500">{stat.suffix}</span>
              </div>
              <div className="w-6 h-px bg-gold-500 mb-3" />
              <p className="section-tag text-navy-700/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
