import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: '首页', labelEn: 'Home', path: '/' },
  { label: '关于我们', labelEn: 'About', path: '/about' },
  { label: '产品服务', labelEn: 'Services', path: '/services' },
  { label: '联系我们', labelEn: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gold-200' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <circle cx="20" cy="20" r="18" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
                <circle cx="20" cy="20" r="13" stroke="#c9a076" strokeWidth="0.75" fill="none" strokeDasharray="2 3"/>
                <path d="M20 8 Q26 14 20 20 Q14 14 20 8Z" fill="#c9a076" opacity="0.8"/>
                <path d="M20 32 Q14 26 20 20 Q26 26 20 32Z" fill="#8B6914" opacity="0.6"/>
                <circle cx="20" cy="14" r="1.5" fill="white"/>
                <circle cx="20" cy="26" r="1.5" fill="#1c1917"/>
                <line x1="8" y1="20" x2="32" y2="20" stroke="#c9a076" strokeWidth="0.5" opacity="0.5"/>
                <line x1="20" y1="8" x2="20" y2="32" stroke="#c9a076" strokeWidth="0.5" opacity="0.5"/>
              </svg>
            </div>
            <div>
              <div className={`font-serif text-lg font-medium tracking-wide leading-tight transition-colors ${
                scrolled ? 'text-ink-800' : 'text-white'
              }`}>
                龙脉风水
              </div>
              <div className={`text-xs tracking-[0.2em] font-light transition-colors ${
                scrolled ? 'text-gold-600' : 'text-gold-300'
              }`}>
                DragonVein Fengshui
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link text-xs tracking-[0.15em] font-medium transition-all ${
                    location.pathname === item.path
                      ? 'text-gold-600 border-b border-gold-500'
                      : scrolled
                      ? 'text-ink-600 hover:text-gold-600'
                      : 'text-white/90 hover:text-gold-300'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/contact" className={`text-xs tracking-widest border px-5 py-2 transition-all duration-300 ${
              scrolled
                ? 'border-gold-500 text-gold-700 hover:bg-gold-600 hover:text-white'
                : 'border-white/60 text-white hover:bg-white/20'
            }`}>
              预约咨询
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden transition-colors ${scrolled ? 'text-ink-700' : 'text-white'}`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white border-t border-gold-100 overflow-hidden transition-all duration-300 ${
        menuOpen ? 'max-h-96' : 'max-h-0'
      }`}>
        <ul className="px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`block py-3 text-sm tracking-wider border-b border-ink-50 ${
                  location.pathname === item.path ? 'text-gold-600 font-medium' : 'text-ink-600'
                }`}
              >
                {item.label}
                <span className="text-xs text-ink-400 ml-2">{item.labelEn}</span>
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link to="/contact" className="btn-gold w-full justify-center text-center block">
              预约咨询
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
