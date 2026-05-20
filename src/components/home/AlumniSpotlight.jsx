import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function AlumniSpotlight() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden bg-navy-900"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              #C9A84C,
              #C9A84C 1px,
              transparent 1px,
              transparent 60px
            )`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/70" />

        {/* Decorative radial */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <motion.p
            className="section-tag mb-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Alumni Spotlight
          </motion.p>

          {/* Large opening quote mark */}
          <motion.div
            className="font-cormorant text-gold-500/20 text-[180px] leading-none -mb-10 -ml-2 select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            "
          </motion.div>

          <motion.blockquote
            className="font-cormorant text-2xl md:text-3xl lg:text-4xl text-white/90 leading-relaxed italic font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            The Department of International Relations at Dhaka University gave me the
            intellectual foundation to navigate the complex world of diplomacy. The critical
            thinking and global perspective I gained here became the bedrock of my career.
          </motion.blockquote>

          {/* Gold separator */}
          <motion.div
            className="flex items-center gap-4 mt-10"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            {/* Avatar placeholder */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-500/30 to-navy-700 border border-gold-500/30 flex items-center justify-center">
              <span className="font-playfair text-gold-400 font-bold text-lg">AK</span>
            </div>
            <div>
              <p className="font-inter font-semibold text-white text-sm">Ambassador Arif Karim</p>
              <p className="font-inter text-white/40 text-xs mt-0.5">
                Former Bangladesh Ambassador to the European Union · Class of 1985
              </p>
            </div>
          </motion.div>
        </div>

        {/* Decorative dots pattern */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:grid grid-cols-6 gap-3 opacity-10">
          {[...Array(36)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          ))}
        </div>
      </div>
    </section>
  );
}
