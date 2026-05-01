import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaFileAlt, FaTimes } from 'react-icons/fa';

const ComplaintFloat = () => {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(false);

  return (
    <div className="complaint-float">
      {/* Tooltip */}
      {hovered && (
        <div className="absolute bottom-16 right-0 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
          {t('complaint.float_btn')}
          <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-gray-900 rotate-45" />
        </div>
      )}

      <Link
        to="/complaint"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex items-center gap-2 bg-gradient-to-r from-saffron-400 to-saffron-500 text-white font-semibold px-4 py-3 rounded-full shadow-saffron hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-sm group"
        aria-label="File a complaint"
      >
        <FaFileAlt className="group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline">{t('complaint.float_btn')}</span>
      </Link>
    </div>
  );
};

export default ComplaintFloat;
