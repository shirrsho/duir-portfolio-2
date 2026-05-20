import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function CTABanner() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="py-24 px-6 bg-ivory-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="relative bg-navy-900 rounded-2xl px-10 py-16 text-center overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-navy-700/30 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
          </div>

          <div className="relative z-10">
            <p className="section-tag mb-4">Begin Your Journey</p>
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-2xl mx-auto">
              Shape the World's
              <span className="text-gold-400"> Future</span>
            </h2>
            <p className="font-inter text-white/50 text-base max-w-xl mx-auto mb-10">
              Applications for the 2026–27 academic year are now open. Join a community of scholars
              committed to understanding and improving international affairs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/programs"
                className="px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 font-inter font-semibold text-sm tracking-wide rounded transition-all duration-200 hover:shadow-lg hover:shadow-gold-500/25"
              >
                Apply Now
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/15 hover:border-white/40 text-white font-inter font-medium text-sm tracking-wide rounded transition-all duration-200"
              >
                Contact Admissions
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
