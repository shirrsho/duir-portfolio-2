import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const centres = [
  {
    name: 'Centre for South Asian Studies (CSAS)',
    focus: 'Regional geopolitics, cross-border diplomacy, and historical-comparative analysis of South Asian states.',
    lead: 'Prof. Dr. Imtiaz Ahmed',
    gradient: 'from-blue-900 to-navy-950',
    icon: '🌏',
  },
  {
    name: 'Bangladesh Foreign Policy Research Unit (BFPRU)',
    focus: 'Analysis of Bangladesh\'s bilateral and multilateral diplomatic relations, foreign policy trends, and strategic posture.',
    lead: 'Prof. Dr. Shahab Enam Khan',
    gradient: 'from-navy-800 to-navy-950',
    icon: '🏛️',
  },
  {
    name: 'Centre for Security & Strategic Studies (CS3)',
    focus: 'Conventional and non-traditional security, defence policy, counter-terrorism, and climate security.',
    lead: 'Dr. Sifat Islam',
    gradient: 'from-slate-800 to-navy-950',
    icon: '🛡️',
  },
  {
    name: 'Global Governance & Development Lab (GGDL)',
    focus: 'SDG implementation, global governance mechanisms, international development cooperation.',
    lead: 'Dr. Tahmina Rashid',
    gradient: 'from-teal-900 to-navy-950',
    icon: '🌐',
  },
  {
    name: 'International Law & Human Rights Cell (ILHRC)',
    focus: 'International humanitarian law, refugee rights, forced migration, and accountability mechanisms.',
    lead: 'Prof. Dr. Delwar Hossain',
    gradient: 'from-indigo-900 to-navy-950',
    icon: '⚖️',
  },
  {
    name: 'Bay of Bengal Studies Centre (BBSC)',
    focus: 'Maritime security, blue economy, and regional maritime governance in the Bay of Bengal.',
    lead: 'Dr. Farhana Haque Rahman',
    gradient: 'from-cyan-900 to-navy-950',
    icon: '⚓',
  },
];

export default function ResearchCentres() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Academic Units</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">Research Centres</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {centres.map((c, i) => (
            <motion.div
              key={c.name}
              className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${c.gradient} text-white group cursor-default`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Gold top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500/0 to-transparent group-hover:via-gold-500/60 transition-all duration-500" />

              <div className="p-8">
                <div className="text-3xl mb-5">{c.icon}</div>
                <h3 className="font-playfair text-lg font-bold leading-snug mb-3">{c.name}</h3>
                <p className="font-inter text-sm text-white/55 leading-relaxed mb-5">{c.focus}</p>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <p className="font-inter text-xs text-gold-400 font-medium">{c.lead}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
