import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function FacultyModal({ faculty, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="fixed inset-y-0 right-0 w-full max-w-xl bg-white z-50 overflow-y-auto shadow-2xl"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        {/* Header */}
        <div className="bg-navy-900 px-8 py-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/10"
          >
            ✕
          </button>

          {/* Avatar */}
          <div className="relative w-20 h-20 rounded-full bg-navy-700 border-2 border-gold-500/40 flex items-center justify-center mb-5">
            <span className="font-playfair text-gold-400 text-2xl font-bold">{faculty.initials}</span>
          </div>

          <h2 className="font-playfair text-2xl font-bold text-white mb-1">{faculty.name}</h2>
          <p className="font-inter text-gold-400 text-sm font-semibold">{faculty.title}</p>
          <p className="font-inter text-white/40 text-xs mt-1">{faculty.email}</p>
        </div>

        {/* Body */}
        <div className="px-8 py-8 space-y-8">
          {/* Education */}
          <div>
            <p className="section-tag mb-3 text-navy-900">Education</p>
            <p className="font-inter text-sm text-navy-900/70 leading-relaxed">{faculty.education}</p>
          </div>

          {/* Research Areas */}
          <div>
            <p className="section-tag mb-3 text-navy-900">Research Areas</p>
            <p className="font-inter text-sm text-navy-900/70 leading-relaxed">{faculty.area}</p>
          </div>

          {/* Courses */}
          <div>
            <p className="section-tag mb-3 text-navy-900">Courses Taught</p>
            <div className="flex flex-wrap gap-2">
              {faculty.courses.map((c) => (
                <span key={c} className="px-3 py-1 bg-ivory-100 rounded-full font-inter text-xs text-navy-900/70 border border-navy-900/8">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div>
            <p className="section-tag mb-3 text-navy-900">Selected Publications</p>
            <ul className="space-y-3">
              {faculty.publications.map((pub) => (
                <li key={pub} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0 mt-2" />
                  <p className="font-inter text-sm text-navy-900/70 leading-relaxed">{pub}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <a
            href={`mailto:${faculty.email}`}
            className="block w-full text-center py-3.5 bg-navy-900 hover:bg-navy-800 text-white font-inter font-semibold text-sm rounded-lg transition-colors"
          >
            Send Email →
          </a>
        </div>
      </motion.div>
    </>
  );
}
