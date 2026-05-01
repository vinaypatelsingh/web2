import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'hi', label: 'हिं', full: 'हिंदी' },
  { code: 'mr', label: 'मर', full: 'मराठी' },
];

interface LanguageSwitcherProps {
  variant?: 'header' | 'footer';
}

const LanguageSwitcher = ({ variant = 'header' }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
  };

  if (variant === 'footer') {
    return (
      <div className="flex gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
              i18n.language === lang.code
                ? 'bg-saffron-400 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0.5 bg-white/10 border border-white/15 rounded-full p-0.5">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          title={lang.full}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
            i18n.language === lang.code
              ? 'bg-[#FF9933] text-white shadow-sm'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
