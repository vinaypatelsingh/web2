import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaChevronLeft, FaChevronRight, FaUsers, FaGavel } from 'react-icons/fa';

const slides = [
  {
    image: '/images/hero-bg-1.jpg',
    overlay: 'linear-gradient(135deg, rgba(0,0,80,0.80) 0%, rgba(0,0,128,0.68) 50%, rgba(0,60,10,0.75) 100%)',
    fallback: 'from-navy-800 via-navy-700 to-india-green-800',
  },
  {
    image: '/images/hero-bg-2.jpg',
    overlay: 'linear-gradient(135deg, rgba(160,60,0,0.78) 0%, rgba(0,0,100,0.70) 60%, rgba(160,60,0,0.75) 100%)',
    fallback: 'from-saffron-800 via-navy-700 to-saffron-900',
  },
  {
    image: '/images/hero-bg-3.jpg',
    overlay: 'linear-gradient(135deg, rgba(0,60,10,0.78) 0%, rgba(0,0,120,0.70) 50%, rgba(0,40,120,0.75) 100%)',
    fallback: 'from-india-green-800 via-navy-700 to-navy-900',
  },
];

const stats = [
  { label: 'Members', value: '50K+' },
  { label: 'States', value: '28+' },
  { label: 'Cases Resolved', value: '15K+' },
  { label: 'Years', value: '25+' },
];

const HeroBanner = () => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative h-[72vh] min-h-[480px] max-h-[680px] flex items-center overflow-hidden" role="banner">

      {/* ── Background slides ── */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'} bg-gradient-to-br ${slide.fallback}`}
        >
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('${slide.image}')` }} />
          <div className="absolute inset-0" style={{ background: slide.overlay }} />
        </div>
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-10 text-center text-white">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-5 text-xs font-semibold tracking-wide">
          <span className="w-1.5 h-1.5 bg-[#FF9933] rounded-full animate-pulse" />
          Registered National Labour Welfare Organisation
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-3 leading-tight drop-shadow-lg font-devanagari">
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-[#FF9933] font-medium mb-5 opacity-90">
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 bg-[#FF9933] hover:bg-orange-400 text-white font-bold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-orange-900/30 group"
          >
            <FaUsers className="text-xs group-hover:scale-110 transition-transform" />
            {t('hero.cta_member')}
          </Link>
          <Link
            to="/complaint"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-2.5 rounded-full text-sm border border-white/30 hover:border-white/50 transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <FaGavel className="text-xs group-hover:scale-110 transition-transform" />
            {t('hero.cta_complaint')}
          </Link>
        </div>

        {/* Stats row — compact inline */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {stats.map((stat, i) => (
            <>
              <div key={stat.label} className="text-center">
                <span className="text-lg md:text-xl font-extrabold text-[#FF9933]">{stat.value}</span>
                <span className="text-white/60 text-xs ml-1.5">{stat.label}</span>
              </div>
              {i < stats.length - 1 && (
                <div key={`sep-${i}`} className="w-px h-4 bg-white/20" />
              )}
            </>
          ))}
        </div>
      </div>

      {/* ── Carousel controls ── */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors text-sm"
        aria-label="Previous slide"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-colors text-sm"
        aria-label="Next slide"
      >
        <FaChevronRight />
      </button>

      {/* ── Slide dots ── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-[#FF9933]' : 'w-2 h-2 bg-white/40'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
