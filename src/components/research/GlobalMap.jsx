import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const partners = [
  { name: 'Harvard Kennedy School', country: 'USA', cx: 205, cy: 145, type: 'Research Partner' },
  { name: 'Sciences Po Paris', country: 'France', cx: 435, cy: 115, type: 'Exchange Partner' },
  { name: 'Oxford University', country: 'UK', cx: 412, cy: 105, type: 'Research Partner' },
  { name: 'Jawaharlal Nehru University', country: 'India', cx: 622, cy: 188, type: 'Exchange Partner' },
  { name: 'Peking University', country: 'China', cx: 722, cy: 148, type: 'Research Partner' },
  { name: 'University of Tokyo', country: 'Japan', cx: 782, cy: 143, type: 'Exchange Partner' },
  { name: 'University of Melbourne', country: 'Australia', cx: 768, cy: 312, type: 'Research Partner' },
  { name: 'University of Cape Town', country: 'South Africa', cx: 492, cy: 312, type: 'MOU Signatory' },
  { name: 'University of Dhaka', country: 'Bangladesh', cx: 652, cy: 188, isHome: true, type: 'Home' },
  { name: 'University of Toronto', country: 'Canada', cx: 212, cy: 118, type: 'Exchange Partner' },
  { name: 'NUS Singapore', country: 'Singapore', cx: 722, cy: 238, type: 'MOU Signatory' },
  { name: 'LSE London', country: 'UK', cx: 415, cy: 108, type: 'Research Partner' },
];

export default function GlobalMap() {
  const [hovered, setHovered] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-6 bg-ivory-100" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="section-tag mb-3">International Network</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy-900">
              Global Partner Map
            </h2>
          </div>
          <p className="font-inter text-sm text-navy-900/50 max-w-xs">
            Hover over a dot to see partner details. Click to view the full partnership profile.
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          className="relative bg-navy-900 rounded-2xl overflow-hidden"
          style={{ paddingBottom: '46%' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-navy-800 to-navy-950" />

            <svg viewBox="0 0 980 480" className="absolute inset-0 w-full h-full">
              <g fill="rgba(27,58,107,0.55)" stroke="rgba(201,168,76,0.1)" strokeWidth="0.5">
                <path d="M80,80 L280,60 L300,180 L200,220 L120,200 Z" />
                <path d="M200,230 L300,230 L310,380 L220,400 L190,320 Z" />
                <path d="M390,70 L500,70 L510,160 L440,170 L380,130 Z" />
                <path d="M420,170 L540,170 L550,360 L470,380 L400,300 Z" />
                <path d="M510,70 L820,80 L840,250 L750,280 L630,230 L580,170 Z" />
                <path d="M720,270 L840,270 L850,370 L730,380 L700,320 Z" />
              </g>
              <g stroke="rgba(201,168,76,0.04)" strokeWidth="0.5">
                {[120, 180, 240, 300, 360].map((y) => (
                  <line key={y} x1="0" y1={y} x2="980" y2={y} />
                ))}
                {[98, 196, 294, 392, 490, 588, 686, 784, 882].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="480" />
                ))}
              </g>

              {/* Connection lines from home */}
              {partners.filter((p) => !p.isHome).map((p) => (
                <motion.line
                  key={p.name}
                  x1={652}
                  y1={188}
                  x2={p.cx}
                  y2={p.cy}
                  stroke={hovered === p.name ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.08)'}
                  strokeWidth={hovered === p.name ? 1 : 0.5}
                  strokeDasharray="4 4"
                  animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
                  initial={{ pathLength: 0 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              ))}

              {/* Dots */}
              {partners.map((p, i) => (
                <g
                  key={p.name}
                  onMouseEnter={() => setHovered(p.name)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r={p.isHome ? 16 : 12}
                    fill="none"
                    stroke={p.isHome ? '#C9A84C' : 'rgba(201,168,76,0.4)'}
                    strokeWidth={p.isHome ? 1.5 : 1}
                    animate={inView ? { r: [p.isHome ? 16 : 12, p.isHome ? 24 : 18], opacity: [0.7, 0] } : {}}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: 'easeOut' }}
                  />
                  <motion.circle
                    cx={p.cx}
                    cy={p.cy}
                    r={p.isHome ? 5 : hovered === p.name ? 5 : 3.5}
                    fill={p.isHome ? '#C9A84C' : hovered === p.name ? '#C9A84C' : 'rgba(201,168,76,0.7)'}
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  />

                  {/* Tooltip */}
                  {hovered === p.name && !p.isHome && (
                    <g>
                      <rect
                        x={p.cx - 80}
                        y={p.cy - 46}
                        width={160}
                        height={40}
                        rx={4}
                        fill="rgba(10,22,40,0.92)"
                        stroke="rgba(201,168,76,0.3)"
                        strokeWidth={0.5}
                      />
                      <text x={p.cx} y={p.cy - 30} textAnchor="middle" fill="white" fontSize={8} fontFamily="Inter">
                        {p.name}
                      </text>
                      <text x={p.cx} y={p.cy - 18} textAnchor="middle" fill="rgba(201,168,76,0.8)" fontSize={7} fontFamily="Inter">
                        {p.type} · {p.country}
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </svg>

            <div className="absolute bottom-5 left-5 flex items-center gap-5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gold-500" />
                <span className="font-inter text-xs text-white/50">DU-IR (Home)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-500/70" />
                <span className="font-inter text-xs text-white/50">Partner University</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
