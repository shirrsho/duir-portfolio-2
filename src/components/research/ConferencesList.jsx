import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const conferences = [
  { status: 'Upcoming', date: 'March 15–16, 2026', title: 'International Symposium on South Asian Security Dynamics', location: 'Dhaka, Bangladesh', type: 'Hosted' },
  { status: 'Upcoming', date: 'April 5, 2026', title: 'Bay of Bengal Forum: Blue Economy & Maritime Governance', location: 'Cox\'s Bazar, Bangladesh', type: 'Co-Hosted' },
  { status: 'Past', date: 'November 12, 2025', title: 'Annual DU-IR Policy Dialogue: Bangladesh at the World Stage', location: 'Dhaka, Bangladesh', type: 'Hosted' },
  { status: 'Past', date: 'September 3–5, 2025', title: 'ISA Asia-Pacific Annual Conference', location: 'Singapore', type: 'Participating' },
  { status: 'Past', date: 'June 20, 2025', title: 'Conference on Climate Justice and the Global South', location: 'Bonn, Germany', type: 'Participating' },
  { status: 'Past', date: 'February 18, 2025', title: 'Rohingya Crisis: International Law Perspectives', location: 'Geneva, Switzerland', type: 'Participating' },
];

const statusColor = {
  Upcoming: 'bg-emerald-500/10 text-emerald-600',
  Past: 'bg-navy-900/6 text-navy-900/40',
};

const typeColor = {
  Hosted: 'bg-gold-500/15 text-gold-600',
  'Co-Hosted': 'bg-blue-500/10 text-blue-600',
  Participating: 'bg-purple-500/10 text-purple-600',
};

export default function ConferencesList() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-ivory-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Academic Events</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">Conferences</h2>
        </motion.div>

        <div className="space-y-3">
          {conferences.map((c, i) => (
            <motion.div
              key={c.title}
              className="flex flex-col md:flex-row md:items-center gap-4 p-6 bg-white rounded-xl border border-navy-900/6 hover:shadow-md transition-shadow"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Date column */}
              <div className="flex-shrink-0 w-40">
                <p className="font-inter text-xs text-navy-900/40">{c.date}</p>
              </div>

              {/* Main */}
              <div className="flex-1">
                <h3 className="font-inter font-semibold text-navy-900 text-sm leading-snug">{c.title}</h3>
                <p className="font-inter text-xs text-navy-900/45 mt-1">📍 {c.location}</p>
              </div>

              {/* Badges */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-[10px] font-inter font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full ${statusColor[c.status]}`}>
                  {c.status}
                </span>
                <span className={`text-[10px] font-inter font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full ${typeColor[c.type]}`}>
                  {c.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
