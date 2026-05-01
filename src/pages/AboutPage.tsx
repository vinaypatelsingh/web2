import { useTranslation } from 'react-i18next';
import { FaQuoteLeft, FaAward, FaGlobe, FaHandshake, FaUsers, FaShieldAlt, FaHeart, FaGavel } from 'react-icons/fa';

const timeline = [
  { year: '1999', event: 'Organization founded by Shri Aayan Murti in New Delhi', color: '#FF9933' },
  { year: '2003', event: 'Expanded to 10 major states with 5,000+ registered members', color: '#138808' },
  { year: '2008', event: 'Launched free legal aid clinics in 15 states', color: '#FF9933' },
  { year: '2012', event: 'Achieved landmark Supreme Court victory for minimum wages', color: '#138808' },
  { year: '2015', event: 'Digital complaint management system launched', color: '#FF9933' },
  { year: '2018', event: 'Crossed 30,000 member milestone', color: '#138808' },
  { year: '2020', event: 'COVID-19 relief: Helped 100,000+ stranded migrant workers', color: '#FF9933' },
  { year: '2024', event: '50,000+ members across all 28 states and 8 UTs', color: '#138808' },
];

const stats = [
  { icon: <FaUsers />, label: 'Members', value: '50,000+', color: '#FF9933' },
  { icon: <FaGlobe />, label: 'States Covered', value: '28+', color: '#ffffff' },
  { icon: <FaHandshake />, label: 'Cases Resolved', value: '15,000+', color: '#138808' },
  { icon: <FaAward />, label: 'Years Active', value: '25+', color: '#FF9933' },
];

const values = [
  { icon: <FaShieldAlt />, title: 'Justice', desc: 'We fight relentlessly for every worker\'s right to fair treatment and legal protection.', color: '#FF9933' },
  { icon: <FaHeart />, title: 'Compassion', desc: 'We treat every complaint with urgency and empathy — understanding workers\' struggles firsthand.', color: '#ffffff' },
  { icon: <FaGavel />, title: 'Accountability', desc: 'We hold employers and authorities accountable through legal action and policy advocacy.', color: '#138808' },
  { icon: <FaHandshake />, title: 'Unity', desc: 'We believe the collective voice of workers is the most powerful instrument for change.', color: '#FF9933' },
];

const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">

      {/* ════ HERO ════ */}
      <section className="trio-bg-vivid text-white py-20 relative overflow-hidden">
        {/* Decorative rings */}
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full border border-white/5 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full border border-white/5 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        {/* Tricolor left bar */}
<div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-xs font-semibold mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#FF9933] animate-pulse" />
            Registered National Labour Welfare Organisation
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            About <span className="text-[#FF9933]">AILWSS</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
            For 25+ years, the All India Labour Welfare Sewa Sangh has stood as the voice of India's working class — fighting for dignity, fairness, and justice.
          </p>
          {/* Tricolor divider */}
          <div className="flex items-center justify-center gap-0 mx-auto w-40 mt-6">
            <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
            <div className="h-1 flex-1 bg-white opacity-50" />
            <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
          </div>
        </div>
      </section>

      {/* ════ STATS STRIP ════ */}
      <section className="py-10 trio-bg">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-3xl mb-2 flex justify-center" style={{ color: s.color }}>{s.icon}</div>
                <div className="text-3xl font-extrabold text-white mb-0.5">{s.value}</div>
                <div className="text-gray-400 text-xs font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ MISSION & VISION ════ */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FF9933] bg-orange-50 px-4 py-1.5 rounded-full mb-3">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Mission & Vision</h2>
            <div className="flex items-center justify-center gap-0 mx-auto w-32">
              <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
              <div className="h-1 flex-1 bg-gray-200" />
              <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-1 transition-transform duration-300">
              <div className="h-2 bg-[#FF9933]" />
              <div className="p-8">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-5">
                  <FaGlobe className="text-[#FF9933] text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  To protect, promote, and advance the rights and welfare of workers across India through legal advocacy, education, collective action, and policy engagement. We stand at the intersection of law and labour rights to ensure every worker is treated with dignity and fairness.
                </p>
              </div>
            </div>
            {/* Vision */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 group hover:-translate-y-1 transition-transform duration-300">
              <div className="h-2 bg-[#138808]" />
              <div className="p-8">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-5">
                  <FaShieldAlt className="text-[#138808] text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  An India where every worker — irrespective of their sector, location, or background — has access to fair wages, safe working conditions, and swift justice. We envision a future where labour rights are not just on paper but a lived reality for every Indian worker.
                </p>
              </div>
            </div>
          </div>

          {/* Founder quote */}
          <div className="trio-bg-vivid rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#FF9933] opacity-5 translate-x-1/4 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#138808] opacity-5 -translate-x-1/4 translate-y-1/4" />
            <div className="relative z-10 flex flex-col md:flex-row items-start gap-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#FF9933]">
                  <img src="/images/owner-photo.jpg" alt="Shri Aayan Murti" className="w-full h-full object-cover" />
                </div>
              </div>
              <div>
                <FaQuoteLeft className="text-[#FF9933] text-3xl opacity-50 mb-3" />
                <blockquote className="text-xl md:text-2xl italic font-semibold text-white mb-5 leading-relaxed">
                  "Aayan Murti with eyes open — Jan Seva teh Khori Desh Seva"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-bold text-[#FF9933] text-sm">{t('about_owner.name')}</div>
                    <div className="text-gray-400 text-xs">{t('about_owner.designation')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ CORE VALUES ════ */}
      <section className="py-16" style={{ background: '#f7f8fc' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#138808] bg-green-50 px-4 py-1.5 rounded-full mb-3">Our Principles</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300 group">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-xl"
                  style={{ background: `${v.color}18`, color: v.color === '#ffffff' ? '#FF9933' : v.color }}
                >
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                <div className="mt-4 h-0.5 w-8 rounded-full" style={{ background: v.color === '#ffffff' ? '#FF9933' : v.color }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ TIMELINE ════ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FF9933] bg-orange-50 px-4 py-1.5 rounded-full mb-3">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">25 Years of Impact</h2>
          </div>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5"
              style={{ background: 'linear-gradient(to bottom, #FF9933, #ffffff, #138808)' }}
            />
            {timeline.map((item, i) => (
              <div key={item.year} className={`flex items-start gap-6 mb-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'} pb-2`}>
                  <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100 inline-block max-w-xs hover:-translate-y-0.5 transition-transform">
                    <div className="font-extrabold text-sm mb-1" style={{ color: item.color }}>{item.year}</div>
                    <p className="text-gray-600 text-xs leading-relaxed">{item.event}</p>
                  </div>
                </div>
                {/* Dot */}
                <div
                  className="w-5 h-5 rounded-full border-4 border-white shadow-lg flex-shrink-0 relative z-10 mt-3"
                  style={{ background: item.color }}
                />
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
