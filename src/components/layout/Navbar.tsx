import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaBars, FaTimes } from 'react-icons/fa';
import LanguageSwitcher from '../shared/LanguageSwitcher';

const Navbar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/news', label: t('nav.news') },
    { path: '/activities', label: t('nav.activities') },
    { path: '/rules-regulations', label: t('nav.rules') },
    { path: '/membership', label: t('nav.membership') },
    { path: '/complaint', label: t('nav.complaint') },
    { path: '/contact', label: t('nav.contact') },
  ];

  return (
    <div className={`sticky top-0 z-50 flex justify-center px-4 transition-all duration-300 ${scrolled ? 'pt-2 pb-1' : 'pt-3 pb-2'}`}>

      {/* ── Floating Pill Navbar ── */}
      <div
        className={`w-full max-w-6xl rounded-2xl border border-white/10 transition-all duration-300 ${
          scrolled
            ? 'bg-black/70 backdrop-blur-xl shadow-2xl shadow-black/40'
            : 'bg-black/50 backdrop-blur-lg shadow-xl shadow-black/20'
        }`}
        style={{ WebkitBackdropFilter: 'blur(16px)' }}
      >
        <div className="px-5 flex items-center justify-between h-12">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="flex flex-col gap-[3px]">
              <div className="w-3.5 h-[3px] rounded-full bg-[#FF9933]" />
              <div className="w-3.5 h-[3px] rounded-full bg-white/60" />
              <div className="w-3.5 h-[3px] rounded-full bg-[#138808]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-none group-hover:text-[#FF9933] transition-colors duration-200">
                AILWSS
              </div>
              <div className="text-[10px] text-white/40 leading-none mt-0.5 hidden sm:block tracking-wide">
                अखिल भारत श्रम कल्याण सेवा संघ
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const isComplaint = link.path === '/complaint';
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3.5 py-1.5 text-[12.5px] font-semibold rounded-xl transition-all duration-200 tracking-wide ${
                    isComplaint
                      ? 'bg-[#FF9933]/90 text-white hover:bg-[#FF9933] shadow-md shadow-orange-900/30 mx-1'
                      : isActive
                      ? 'text-[#FF9933] bg-white/8'
                      : 'text-white/75 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {link.label}
                  {/* Active underline dot */}
                  {!isComplaint && isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#FF9933]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: language + hamburger */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white/70 hover:text-white p-1.5 rounded-lg bg-white/8 hover:bg-white/15 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown — sits inside the pill */}
        {isOpen && (
          <div className="md:hidden border-t border-white/8 px-3 pb-3 pt-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-xl mb-0.5 transition-colors ${
                    link.path === '/complaint'
                      ? 'text-[#FF9933] font-bold bg-[#FF9933]/10'
                      : isActive
                      ? 'text-[#FF9933] bg-white/8'
                      : 'text-white/70 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
