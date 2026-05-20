import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const publications = [
  { year: 2024, title: 'Securitisation and Counter-Terrorism Governance in Bangladesh', authors: 'Khan, S.E. & Islam, S.', journal: 'Asian Security', type: 'Journal Article' },
  { year: 2024, title: 'Blue Economy Governance in the Bay of Bengal: Challenges and Prospects', authors: 'Rahman, F.H.', journal: 'Ocean Development & International Law', type: 'Journal Article' },
  { year: 2023, title: 'The Rohingya Crisis Revisited: Sovereignty, Statelessness, and ASEAN Diplomacy', authors: 'Hossain, D. & Khan, S.E.', journal: 'Third World Quarterly', type: 'Journal Article' },
  { year: 2023, title: 'Bangladesh Foreign Policy at Fifty: Continuity and Change', authors: 'Khan, S.E. (Ed.)', journal: 'University Press Limited', type: 'Book' },
  { year: 2023, title: 'Climate Justice, International Law, and the Global South', authors: 'Rahman, F.H. & Rashid, T.', journal: 'Leiden Journal of International Law', type: 'Journal Article' },
  { year: 2022, title: 'China\'s BRI and Bangladesh: Strategic Autonomy in Peripheral Positioning', authors: 'Islam, M.S.', journal: 'Journal of Contemporary China', type: 'Journal Article' },
  { year: 2022, title: 'Environmental Peacebuilding: Water Diplomacy in South Asia', authors: 'Wahra, N.', journal: 'Global Environmental Politics', type: 'Journal Article' },
  { year: 2022, title: 'Gender Dimensions of Global Governance: Agency in the Margins', authors: 'Rashid, T.', journal: 'Global Governance: A Review', type: 'Journal Article' },
  { year: 2021, title: 'National Identity and Ethnic Conflict in South Asia', authors: 'Yasmin, L.', journal: 'Nations and Nationalism', type: 'Journal Article' },
  { year: 2021, title: 'Bangladesh\'s Peacekeeping Contribution: Soft Power and Strategic Interest', authors: 'Islam, S.', journal: 'International Peacekeeping', type: 'Journal Article' },
];

const years = ['All', '2024', '2023', '2022', '2021'];
const types = ['All', 'Journal Article', 'Book'];

export default function PublicationsList() {
  const [yearFilter, setYearFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = publications.filter((p) =>
    (yearFilter === 'All' || p.year.toString() === yearFilter) &&
    (typeFilter === 'All' || p.type === typeFilter)
  );

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Scholarly Output</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">Publications</h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          <div className="flex gap-1 items-center">
            <span className="section-tag mr-2">Year:</span>
            {years.map((y) => (
              <button key={y} onClick={() => setYearFilter(y)}
                className={`px-3 py-1 rounded-full font-inter text-xs font-semibold transition-all ${
                  yearFilter === y ? 'bg-navy-900 text-white' : 'border border-navy-900/15 text-navy-900/50 hover:border-navy-900/40'
                }`}>
                {y}
              </button>
            ))}
          </div>
          <div className="flex gap-1 items-center">
            <span className="section-tag mr-2">Type:</span>
            {types.map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)}
                className={`px-3 py-1 rounded-full font-inter text-xs font-semibold transition-all ${
                  typeFilter === t ? 'bg-gold-500 text-navy-900' : 'border border-navy-900/15 text-navy-900/50 hover:border-navy-900/40'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </motion.div>

        {/* List */}
        <div className="space-y-3">
          {filtered.map((pub, i) => (
            <motion.div
              key={pub.title}
              className="p-6 bg-ivory-50 rounded-xl border border-navy-900/6 hover:border-gold-500/30 transition-colors group"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1">
                  <p className="font-inter font-semibold text-navy-900 text-sm leading-snug group-hover:text-navy-700 transition-colors">
                    {pub.title}
                  </p>
                  <p className="font-inter text-xs text-navy-900/50 mt-1">{pub.authors}</p>
                  <p className="font-inter text-xs text-gold-500 mt-0.5 italic">{pub.journal}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-[10px] font-inter font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                    pub.type === 'Book' ? 'bg-amber-500/10 text-amber-600' : 'bg-blue-500/10 text-blue-600'
                  }`}>
                    {pub.type}
                  </span>
                  <span className="font-playfair text-lg font-bold text-navy-900/20">{pub.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
