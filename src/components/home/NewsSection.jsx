import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const news = [
  {
    type: 'Conference',
    date: 'March 15, 2026',
    title: 'International Symposium on South Asian Security Dynamics',
    excerpt: 'Leading scholars from 12 nations gather to discuss shifting security architectures in the subcontinent.',
    color: 'from-navy-700 to-navy-900',
  },
  {
    type: 'Publication',
    date: 'February 28, 2026',
    title: 'New Journal Article: Rohingya Crisis & ASEAN Diplomacy',
    excerpt: "Prof. Rahman's groundbreaking analysis published in the Journal of International Studies.",
    color: 'from-[#1a3a5c] to-navy-900',
  },
  {
    type: 'Achievement',
    date: 'February 10, 2026',
    title: 'DU-IR Student Wins UN Model Assembly Gold Award',
    excerpt: 'Rania Hossain secures top honours at the National Model United Nations Conference.',
    color: 'from-navy-800 to-[#0c2545]',
  },
  {
    type: 'Seminar',
    date: 'January 22, 2026',
    title: 'Guest Lecture: Bangladesh Foreign Policy at 50',
    excerpt: "Former Ambassador delivers keynote on Bangladesh's evolving diplomatic identity and strategic outlook.",
    color: 'from-[#1B3A6B] to-navy-900',
  },
  {
    type: 'Partnership',
    date: 'January 5, 2026',
    title: 'New MOU Signed with Sciences Po Paris',
    excerpt: 'Student and faculty exchange programme to commence from the 2026–27 academic year.',
    color: 'from-navy-700 to-navy-950',
  },
];

const typeBadgeColor = {
  Conference: 'bg-gold-500/20 text-gold-400',
  Publication: 'bg-blue-500/15 text-blue-300',
  Achievement: 'bg-emerald-500/15 text-emerald-300',
  Seminar: 'bg-purple-500/15 text-purple-300',
  Partnership: 'bg-rose-500/15 text-rose-300',
};

export default function NewsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-ivory-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="section-tag mb-3">Latest Updates</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
              News & Events
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 font-inter text-sm font-semibold text-gold-500 hover:text-gold-600 transition-colors">
            View All <span>→</span>
          </button>
        </motion.div>

        {/* Horizontal scroll cards */}
        <motion.div
          className="flex gap-5 overflow-x-auto pb-4 hide-scrollbar"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {news.map((item, i) => (
            <motion.article
              key={item.title}
              className={`flex-shrink-0 w-[320px] md:w-[360px] rounded-xl overflow-hidden bg-gradient-to-br ${item.color} text-white group cursor-pointer hover:-translate-y-1 transition-transform duration-300`}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              {/* Glassmorphism inner */}
              <div className="p-7 h-full flex flex-col" style={{ minHeight: 280 }}>
                <div className="flex items-center justify-between mb-auto">
                  <span
                    className={`text-[10px] font-inter font-600 tracking-widest uppercase px-2.5 py-1 rounded-full ${
                      typeBadgeColor[item.type] || 'bg-white/10 text-white/70'
                    }`}
                  >
                    {item.type}
                  </span>
                  <span className="text-white/40 font-inter text-xs">{item.date}</span>
                </div>

                <div className="mt-8">
                  <h3 className="font-playfair text-xl font-bold leading-snug mb-3 group-hover:text-gold-300 transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="font-inter text-sm text-white/60 leading-relaxed">{item.excerpt}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-gold-400 font-inter text-sm font-semibold">
                  Read more
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
