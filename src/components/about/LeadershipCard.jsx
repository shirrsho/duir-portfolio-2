import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function LeadershipCard() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag mb-3">Department Head</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
            Our Leadership
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row gap-10 items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="w-48 h-60 md:w-56 md:h-72 rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 border border-gold-500/20 flex items-end overflow-hidden relative">
              {/* Placeholder for actual image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-playfair text-gold-400/30 text-8xl font-bold select-none">
                  IR
                </span>
              </div>
              <div className="relative w-full px-5 py-4 glass-dark">
                <p className="font-inter text-white text-xs font-semibold">Prof. Dr. Shahab Enam Khan</p>
                <p className="font-inter text-gold-400 text-[10px] mt-0.5">Chairperson</p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="flex-1">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-navy-900 mb-1">
              Prof. Dr. Shahab Enam Khan
            </h3>
            <p className="font-inter text-gold-500 text-sm font-semibold tracking-wide mb-6">
              Chairperson, Department of International Relations
            </p>

            <div className="space-y-4 font-inter text-navy-900/65 text-sm leading-relaxed">
              <p>
                Professor Shahab Enam Khan is a distinguished scholar of South Asian security,
                Bangladesh foreign policy, and non-traditional security. He holds a Ph.D. from
                Jawaharlal Nehru University, New Delhi, and has been a visiting researcher at
                institutions across Europe and North America.
              </p>
              <p>
                His policy work has been influential across multiple government ministries and
                international organisations, and he regularly contributes analysis to international
                media on regional geopolitics and strategic affairs.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to="/faculty"
                className="px-5 py-2.5 bg-navy-900 hover:bg-navy-800 text-white font-inter font-semibold text-sm rounded transition-colors"
              >
                Meet All Faculty
              </Link>
              <a
                href="mailto:chair.ir@du.ac.bd"
                className="px-5 py-2.5 border border-navy-900/20 hover:border-gold-500 hover:text-gold-600 text-navy-900/70 font-inter font-medium text-sm rounded transition-all"
              >
                Contact Office
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
