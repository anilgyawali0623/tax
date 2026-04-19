import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50"
      style={{ background: 'rgba(6,13,28,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 flex items-center justify-center"
            style={{ border: '1px solid #C9A84C' }}>
            <span className="gold-text font-serif font-bold text-sm">Y</span>
          </div>
          <span className="font-serif text-lg tracking-wide text-stone-100">
            YogaTax Solutions
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link text-sm tracking-widest uppercase font-light transition-colors duration-200 ${
                location.pathname === link.to
                  ? 'active'
                  : ''
              }`}
              style={{ color: location.pathname === link.to ? '#C9A84C' : '#c8c0b0' }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact"
            className="ml-2 px-5 py-2 text-xs tracking-widest uppercase font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)',
              color: '#060D1C',
              letterSpacing: '0.12em'
            }}>
            Booking
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            style={{ background: '#C9A84C' }} />
          <span className={`block w-6 h-px transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            style={{ background: '#C9A84C' }} />
          <span className={`block w-6 h-px transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            style={{ background: '#C9A84C' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-5"
          style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}>
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase font-light"
              style={{ color: location.pathname === link.to ? '#C9A84C' : '#c8c0b0' }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)}
            className="self-start px-5 py-2 text-xs tracking-widest uppercase font-medium"
            style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)', color: '#060D1C' }}>
            Free Consultation
          </Link>
        </div>
      )}
    </nav>
  );
}
