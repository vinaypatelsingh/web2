import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaYoutube, FaFacebook, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import AshokaStambh from '../shared/AshokaStambh';
import AshokaChakra from '../shared/AshokaChakra';
import LanguageSwitcher from '../shared/LanguageSwitcher';

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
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
    <footer className="footer-bg text-white">
      {/* Tricolor top stripe */}
      <div className="tricolor-stripe-top" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <AshokaStambh size={60} className="opacity-90" />
              <div>
                <h3 className="text-saffron-400 font-bold text-sm leading-tight font-devanagari">
                  अखिल भारत श्रम कल्याण सेवा संघ
                </h3>
                <p className="text-gray-300 text-xs">All India Labour Welfare Sewa Sangh</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-2 mb-4">
              <AshokaChakra size={32} className="opacity-70" />
              <span className="text-xs text-saffron-400 italic">
                "Jan Seva teh Khori Desh Seva"
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-saffron-400 font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">
              {t('footer.quick_links')}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 text-sm hover:text-saffron-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-saffron-400 rounded-full group-hover:scale-125 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-saffron-400 font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">
              {t('contact.section_title')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-saffron-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  123, Labour Bhawan, Connaught Place,<br />
                  New Delhi - 110001, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-saffron-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-saffron-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@ailwss.org</span>
              </li>
            </ul>
          </div>

          {/* Social & Language */}
          <div>
            <h4 className="text-saffron-400 font-bold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-white/10">
              {t('footer.follow_us')}
            </h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://youtube.com/@BharatNews44"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 transition-colors duration-200 hover:-translate-y-1 transform"
                aria-label="YouTube"
              >
                <FaYoutube className="text-white text-lg" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors duration-200 hover:-translate-y-1 transform"
                aria-label="Facebook"
              >
                <FaFacebook className="text-white text-lg" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 transition-colors duration-200 hover:-translate-y-1 transform"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-white text-lg" />
              </a>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-2">{t('footer.language')}</p>
              <LanguageSwitcher variant="footer" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-gray-400 text-xs text-center">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-2">
            <span className="w-4 h-1 bg-saffron-400 rounded" />
            <span className="w-4 h-1 bg-white rounded" />
            <span className="w-4 h-1 bg-india-green-500 rounded" />
          </div>
        </div>
      </div>

      {/* Tricolor bottom stripe */}
      <div className="tricolor-stripe" />
    </footer>
  );
};

export default Footer;
