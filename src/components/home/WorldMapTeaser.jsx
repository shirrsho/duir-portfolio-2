import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Partner dots on an approximate SVG world map viewBox
const partners = [
  { name: 'Harvard University', country: 'USA', cx: 205, cy: 145 },
  { name: 'Sciences Po Paris', country: 'France', cx: 435, cy: 118 },
  { name: 'Oxford University', country: 'UK', cx: 415, cy: 105 },
  { name: 'Jawaharlal Nehru University', country: 'India', cx: 620, cy: 185 },
  { name: 'Peking University', country: 'China', cx: 720, cy: 150 },
  { name: 'University of Tokyo', country: 'Japan', cx: 780, cy: 145 },
  { name: 'University of Melbourne', country: 'Australia', cx: 765, cy: 310 },
  { name: 'University of Cape Town', country: 'South Africa', cx: 490, cy: 310 },
  { name: 'University of Dhaka', country: 'Bangladesh', cx: 655, cy: 185, isHome: true },
  { name: 'University of Toronto', country: 'Canada', cx: 210, cy: 120 },
  { name: 'NUS Singapore', country: 'Singapore', cx: 720, cy: 240 },
  { name: 'LSE London', country: 'UK', cx: 418, cy: 108 },
];

export default function WorldMapTeaser() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="section-tag mb-3">Our Global Reach</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
              A World-Wide Network
            </h2>
            <p className="font-inter text-navy-900/50 text-base mt-4 max-w-lg">
              Partnerships with leading universities across five continents, enabling our students
              to engage globally from day one.
            </p>
          </div>
          <Link
            to="/research"
            className="self-start md:self-auto px-6 py-3 border border-navy-900/20 hover:border-gold-500 hover:text-gold-600 text-navy-900/70 font-inter font-semibold text-sm rounded transition-all duration-200 whitespace-nowrap"
          >
            Explore Global Footprint →
          </Link>
        </motion.div>

        {/* Map */}
        <motion.div
          className="relative bg-navy-900 rounded-2xl overflow-hidden"
          style={{ paddingBottom: '46%' }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="absolute inset-0">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy-800 to-navy-950" />

            {/* SVG Map */}
            <svg
              viewBox="0 0 980 480"
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Simplified world outline paths */}
              <g fill="rgba(27,58,107,0.6)" stroke="rgba(201,168,76,0.12)" strokeWidth="0.5">
                {/* North America */}
                <path d="M80,80 L280,60 L300,180 L200,220 L120,200 Z" />
                {/* South America */}
                <path d="M200,230 L300,230 L310,380 L220,400 L190,320 Z" />
                {/* Europe */}
                <path d="M390,70 L500,70 L510,160 L440,170 L380,130 Z" />
                {/* Africa */}
                <path d="M420,170 L540,170 L550,360 L470,380 L400,300 Z" />
                {/* Asia */}
                <path d="M510,70 L820,80 L840,250 L750,280 L630,230 L580,170 Z" />
                {/* Australia */}
                <path d="M720,270 L840,270 L850,370 L730,380 L700,320 Z" />
              </g>

              {/* Grid lines */}
              <g stroke="rgba(201,168,76,0.05)" strokeWidth="0.5">
                {[120, 180, 240, 300, 360].map((y) => (
                  <line key={y} x1="0" y1={y} x2="980" y2={y} />
                ))}
                {[98, 196, 294, 392, 490, 588, 686, 784, 882].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="480" />
                ))}
              </g>

              {/* Partner dots */}
              {partners.map((p, i) => (
                <g key={p.name}>
                  {/* Pulse ring */}
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r={p.isHome ? 14 : 10}
                    fill="none"
                    stroke={p.isHome ? '#C9A84C' : 'rgba(201,168,76,0.5)'}
                    strokeWidth={p.isHome ? 1.5 : 1}
                    animate={inView ? { r: [p.isHome ? 14 : 10, p.isHome ? 22 : 16], opacity: [0.7, 0] } : {}}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: 'easeOut' }}
                  />
                  {/* Core dot */}
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r={p.isHome ? 5 : 3.5}
                    fill={p.isHome ? '#C9A84C' : 'rgba(201,168,76,0.75)'}
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  />
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-5 left-5 flex items-center gap-5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold-500" />
                <span className="font-inter text-xs text-white/50">Home (Dhaka)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-500/70" />
                <span className="font-inter text-xs text-white/50">Partner University</span>
              </div>
            </div>

            {/* Counter badge */}
            <div className="absolute top-5 right-5 glass-dark rounded-lg px-4 py-2.5">
              <p className="font-playfair text-2xl font-bold text-white">45+</p>
              <p className="section-tag text-[9px]">Partner Institutions</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
