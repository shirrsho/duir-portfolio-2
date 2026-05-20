import { motion } from 'framer-motion';

const specializationColors = {
  'Security Studies': 'bg-blue-500/10 text-blue-600',
  Geopolitics: 'bg-purple-500/10 text-purple-600',
  'International Law': 'bg-emerald-500/10 text-emerald-600',
  'South Asia': 'bg-amber-500/10 text-amber-600',
  'Conflict Resolution': 'bg-rose-500/10 text-rose-600',
  'Global Governance': 'bg-teal-500/10 text-teal-600',
};

export default function FacultyCard({ faculty, index, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      onClick={onClick}
      className="group bg-white rounded-xl border border-navy-900/8 overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-navy-900/8 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Photo area */}
      <div className="relative h-52 bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center overflow-hidden">
        {/* Pattern background */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Initials avatar */}
        <div className="relative w-24 h-24 rounded-full bg-navy-700 border-2 border-gold-500/30 flex items-center justify-center">
          <span className="font-playfair text-gold-400 text-3xl font-bold">
            {faculty.initials}
          </span>
        </div>

        {/* Specialization chip */}
        <div className="absolute top-4 right-4">
          <span
            className={`text-[10px] font-inter font-600 tracking-wider uppercase px-2.5 py-1 rounded-full ${
              specializationColors[faculty.specialization] || 'bg-white/10 text-white/70'
            }`}
          >
            {faculty.specialization}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-playfair text-lg font-bold text-navy-900 group-hover:text-navy-700 transition-colors">
          {faculty.name}
        </h3>
        <p className="font-inter text-xs text-gold-500 font-semibold tracking-wide mt-0.5 mb-3">
          {faculty.title}
        </p>
        <p className="font-inter text-xs text-navy-900/50 leading-relaxed line-clamp-2">{faculty.area}</p>

        <div className="flex items-center justify-between mt-5">
          <a
            href={`mailto:${faculty.email}`}
            onClick={(e) => e.stopPropagation()}
            className="font-inter text-xs text-navy-900/40 hover:text-gold-500 transition-colors"
          >
            {faculty.email}
          </a>
          <span className="text-gold-500 font-inter text-sm font-semibold group-hover:translate-x-1 transition-transform duration-200 inline-block">
            →
          </span>
        </div>
      </div>
    </motion.div>
  );
}
