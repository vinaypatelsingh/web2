import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaShieldAlt, FaGavel, FaHandshake, FaHeart, FaArrowRight } from 'react-icons/fa';
import AshokaChakra from '../shared/AshokaChakra';

const benefits = [
  { icon: <FaShieldAlt />, title: 'Legal Protection', desc: 'Full legal aid and representation in labour disputes' },
  { icon: <FaGavel />, title: 'Dispute Resolution', desc: 'Fast-track complaint resolution with our expert team' },
  { icon: <FaHandshake />, title: 'Union Support', desc: 'Collective bargaining and negotiation support' },
  { icon: <FaHeart />, title: 'Welfare Benefits', desc: 'Health, insurance, and social security guidance' },
];

const MembershipCTA = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-saffron-50 via-white to-india-green-50 relative overflow-hidden" id="membership-cta">

      {/* Background chakra */}
      <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
        <AshokaChakra size={300} className="chakra-spin" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Benefits side */}
          <div>
            <span className="inline-block bg-saffron-100 text-saffron-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Member Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-500 mb-4">
              {t('membership.section_title')}
            </h2>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              {t('membership.section_subtitle')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b) => (
                <div key={b.title} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover-lift saffron-card">
                  <div className="flex items-center justify-center w-10 h-10 bg-saffron-100 text-saffron-500 rounded-lg mb-3 text-lg">
                    {b.icon}
                  </div>
                  <h4 className="font-bold text-gray-800 mb-1 text-sm">{b.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className="membership-card relative">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-2">{t('membership.cta_title')}</h3>
              <p className="text-blue-200 text-sm mb-6">{t('membership.cta_subtitle')}</p>

              {/* Fee */}
              <div className="bg-white/10 rounded-xl p-5 mb-6">
                <div className="text-gray-300 text-sm mb-1">Membership Fee</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-saffron-400">₹500</span>
                  <span className="text-gray-300 text-sm">/ year</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {[
                    'Lifetime access to legal aid',
                    'Free complaint filing',
                    'Member identity card',
                    'Priority dispute resolution',
                    'Welfare scheme benefits',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-200">
                      <span className="w-1.5 h-1.5 bg-saffron-400 rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/membership"
                className="flex items-center justify-center gap-2 bg-saffron-400 hover:bg-saffron-500 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-saffron group w-full text-center"
              >
                {t('membership.join_btn')}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <p className="text-blue-200 text-xs mt-3 text-center">
                Secure payment via Razorpay · Instant confirmation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipCTA;
