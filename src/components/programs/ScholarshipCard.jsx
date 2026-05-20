import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function ScholarshipCard() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-16 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="relative bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-10 md:p-14 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Gold border accent */}
          <div className="absolute inset-0 rounded-2xl border-2 border-gold-500/20" />
          <div className="absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="section-tag mb-4">Financial Support</p>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-5">
                Scholarships &<br />Financial Aid
              </h2>
              <p className="font-inter text-white/55 text-sm leading-relaxed">
                We are committed to making world-class IR education accessible. A range of merit-based
                and need-based scholarships are available to both undergraduate and postgraduate students,
                alongside competitive teaching assistantships for doctoral candidates.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: 'DU Merit Scholarship', value: 'Full tuition waiver for top-ranked students' },
                { label: 'Chancellor\'s Award', value: 'Cash stipend + fee waiver (postgrad)' },
                { label: 'Teaching Assistantship', value: 'Monthly stipend for PhD candidates' },
                { label: 'International Exchange Grant', value: 'Partial funding for partner-university visits' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-lg bg-white/5 border border-white/8">
                  <span className="w-2 h-2 rounded-full bg-gold-500 flex-shrink-0 mt-1.5" />
                  <div>
                    <p className="font-inter text-sm font-semibold text-white">{item.label}</p>
                    <p className="font-inter text-xs text-white/45 mt-0.5">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
