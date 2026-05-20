import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const footerLinks = {
  Department: [
    { label: 'About Us', path: '/about' },
    { label: 'Academic Programs', path: '/programs' },
    { label: 'Faculty', path: '/faculty' },
    { label: 'Research', path: '/research' },
  ],
  Resources: [
    { label: 'Admissions', path: '/programs' },
    { label: 'Publications', path: '/research' },
    { label: 'Events', path: '/research' },
    { label: 'Contact', path: '/contact' },
  ],
};

const socials = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-gold-500 flex items-center justify-center flex-shrink-0">
                <span className="text-gold-500 font-playfair font-bold">DU</span>
              </div>
              <div>
                <p className="font-playfair font-semibold text-base leading-none">
                  University of Dhaka
                </p>
                <p className="text-gold-500 text-[10px] tracking-[0.2em] uppercase font-inter mt-1">
                  Department of International Relations
                </p>
              </div>
            </div>
            <p className="text-white/50 font-inter text-sm leading-relaxed max-w-sm mt-6">
              Established in 1947, the Department of International Relations at the University of Dhaka
              has been shaping diplomats, policymakers, and global thought leaders for over seven decades.
            </p>
            <div className="flex gap-4 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded border border-white/10 flex items-center justify-center text-white/40 hover:text-gold-400 hover:border-gold-500/40 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="section-tag mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-inter text-sm text-white/50 hover:text-gold-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 font-inter text-xs">
            © {new Date().getFullYear()} University of Dhaka — Department of International Relations.
            All rights reserved.
          </p>
          <p className="text-white/20 font-inter text-xs">
            Arts Building, University of Dhaka, Dhaka-1000, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
