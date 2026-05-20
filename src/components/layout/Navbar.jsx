import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Faculty', path: '/faculty' },
  { label: 'Research', path: '/research' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-dark shadow-lg shadow-navy-900/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full border-2 border-gold-500 flex items-center justify-center">
            <span className="text-gold-500 font-playfair font-bold text-sm">DU</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-white font-playfair font-semibold text-sm leading-none">
              University of Dhaka
            </p>
            <p className="text-gold-500 text-[10px] tracking-[0.2em] uppercase font-inter mt-0.5">
              International Relations
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-inter text-sm font-medium tracking-wide transition-colors duration-200 relative group ${
                  isActive ? 'text-gold-400' : 'text-white/80 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold-500 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            to="/programs"
            className="px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-inter font-600 text-sm rounded transition-all duration-200 font-semibold tracking-wide"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block h-0.5 bg-white origin-center"
              animate={
                menuOpen
                  ? i === 0
                    ? { rotate: 45, y: 8, width: 24 }
                    : i === 1
                    ? { opacity: 0, width: 0 }
                    : { rotate: -45, y: -8, width: 24 }
                  : { rotate: 0, y: 0, opacity: 1, width: i === 1 ? 16 : 24 }
              }
              transition={{ duration: 0.25 }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden glass-dark border-t border-white/5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-inter text-base font-medium ${
                      isActive ? 'text-gold-400' : 'text-white/80'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/programs"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-5 py-3 bg-gold-500 text-navy-900 font-inter font-semibold text-sm rounded text-center"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
