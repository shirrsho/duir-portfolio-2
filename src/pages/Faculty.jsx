import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import { facultyData, specializations } from '../data/faculty';
import FacultyCard from '../components/faculty/FacultyCard';
import FacultyModal from '../components/faculty/FacultyModal';

export default function Faculty() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === 'All'
      ? facultyData
      : facultyData.filter((f) => f.specialization === filter);

  return (
    <PageTransition>
      <PageHero
        tag="Our Scholars"
        title={<>Esteemed<br />Faculty</>}
        subtitle="World-class scholars, seasoned diplomats, and passionate educators — meet the intellectual architects of the department."
      />

      {/* Filter bar */}
      <section className="bg-white border-b border-navy-900/8 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex gap-2 overflow-x-auto hide-scrollbar">
          {specializations.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full font-inter text-xs font-semibold transition-all duration-200 ${
                filter === s
                  ? 'bg-navy-900 text-white'
                  : 'border border-navy-900/15 text-navy-900/60 hover:border-navy-900/40 hover:text-navy-900'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-6 bg-ivory-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filtered.map((faculty, i) => (
                <FacultyCard
                  key={faculty.id}
                  faculty={faculty}
                  index={i}
                  onClick={() => setSelected(faculty)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center font-inter text-navy-900/40 py-16">
              No faculty found for this specialization.
            </p>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <FacultyModal faculty={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
