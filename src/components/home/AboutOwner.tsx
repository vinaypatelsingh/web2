import { useTranslation } from 'react-i18next';
import { FaQuoteLeft, FaAward, FaGlobe, FaHandshake } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AboutOwner = () => {
  const { t } = useTranslation();

  return (
    <section className="py-10 md:py-14 bg-gradient-to-br from-gray-50 via-white to-saffron-50" id="about-owner">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section header */}
        <div className="text-center mb-7">
          <span className="inline-block bg-saffron-100 text-saffron-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-500 mb-3">
            {t('about_owner.section_title')}
          </h2>
          <div className="flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-saffron-400 to-india-green-500 rounded" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Photo side */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-saffron-400 to-navy-500 rounded-2xl transform rotate-3 scale-105 opacity-20" />
              <div className="relative">
                {/* Owner Photo */}
                <div className="w-52 h-64 md:w-60 md:h-72 rounded-2xl flex items-center justify-center shadow-navy overflow-hidden">
                  <img src="/images/owner-photo.jpg" alt="Shri Aayan Murti" className="w-full h-full object-cover" />
                </div>

                {/* Badge overlay */}
                <div className="absolute -bottom-4 -right-4 bg-saffron-400 text-white rounded-xl p-3 shadow-saffron">
                  <FaAward className="text-2xl mb-1" />
                  <div className="text-xs font-bold text-center">National<br />President</div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-sm">
              {[
                { icon: <FaGlobe />, label: '28 States', sub: 'Covered' },
                { icon: <FaHandshake />, label: '25+ Years', sub: 'Experience' },
                { icon: <FaAward />, label: '50K+', sub: 'Members' },
              ].map((item) => (
                <div key={item.label} className="text-center p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="text-saffron-500 text-lg mb-1 flex justify-center">{item.icon}</div>
                  <div className="font-bold text-navy-500 text-sm">{item.label}</div>
                  <div className="text-gray-500 text-xs">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Content side */}
          <div className="saffron-card rounded-2xl p-5 md:p-7">
            {/* Quote icon */}
            <FaQuoteLeft className="text-4xl text-saffron-400 opacity-30 mb-4" />

            <h3 className="text-2xl md:text-3xl font-bold text-navy-500 mb-2">
              {t('about_owner.name')}
            </h3>
            <p className="text-saffron-500 font-semibold mb-4 text-sm uppercase tracking-wide">
              {t('about_owner.designation')}
            </p>

            {/* Divider */}
            <div className="w-16 h-0.5 bg-gradient-to-r from-saffron-400 to-india-green-500 mb-4" />

            <p className="text-gray-600 leading-relaxed mb-4 text-sm">
              {t('about_owner.bio')}
            </p>

            {/* Quote */}
            <blockquote className="bg-navy-500 text-white rounded-xl p-4 mb-4 relative overflow-hidden">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-saffron-400 opacity-20 rounded-full" />
              <p className="text-sm italic font-medium leading-relaxed relative">
                "Aayan Murti with eyes open — Jan Seva teh Khori Desh Seva"
              </p>
              <p className="text-saffron-400 text-xs mt-2">— Founder's Motto</p>
            </blockquote>

            {/* Values */}
            <div className="flex flex-wrap gap-2 mb-4">
              {['Labour Rights', 'Social Justice', 'Worker Welfare', 'Legal Aid', 'National Unity'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-saffron-100 text-saffron-700 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 btn-navy text-sm"
            >
              {t('about_owner.read_more')} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOwner;
