import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaChevronDown, FaChevronUp, FaDownload, FaBookOpen, FaGavel, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import AshokaChakra from '../components/shared/AshokaChakra';

const rulesData = [
  {
    id: 'labour-laws',
    icon: <FaGavel />,
    titleKey: 'rules.labour_laws',
    color: 'from-navy-500 to-navy-700',
    items: [
      { q: 'Minimum Wage Act', a: 'Every employer is required to pay workers the minimum wage fixed by the government. The current national floor-level minimum wage is ₹176/day. State governments may fix higher rates.' },
      { q: 'Payment of Wages Act 1936', a: 'Wages must be paid on time and without unauthorized deductions. Workers must receive their wages within 7-10 days of the wage period ending.' },
      { q: 'Factories Act 1948', a: 'Governs health, safety and welfare of factory workers. Working hours are limited to 48 per week and 9 per day, with mandatory rest intervals.' },
      { q: 'Industrial Disputes Act 1947', a: 'Provides machinery for investigation and settlement of industrial disputes. Workers have the right to conciliation, arbitration, and adjudication.' },
      { q: 'Employee Provident Fund (EPF)', a: 'Employers with 20+ employees must contribute 12% of wages to EPF. Workers can withdraw EPF on retirement, resignation, or medical emergencies.' },
    ],
  },
  {
    id: 'member-rules',
    icon: <FaBookOpen />,
    titleKey: 'rules.member_rules',
    color: 'from-saffron-400 to-saffron-600',
    items: [
      { q: 'Eligibility for Membership', a: 'Any Indian worker aged 18-60 engaged in any employment sector is eligible for membership. Self-employed individuals, gig workers, and informal sector workers are also welcome.' },
      { q: 'Membership Fee', a: 'Annual membership fee is ₹500. Senior citizens (60+) and differently-abled members get 50% concession. Life membership is available for ₹5,000.' },
      { q: 'Rights of Members', a: 'Members have the right to vote in organizational elections, access legal aid, file complaints, attend general meetings, and receive welfare benefits.' },
      { q: 'Obligations of Members', a: 'Members must pay annual fees timely, act in accordance with the constitution, and not engage in activities contrary to the interests of the organization.' },
      { q: 'Membership Renewal', a: 'Membership must be renewed annually before March 31. Members with arrears for more than 2 years may be removed from the register.' },
    ],
  },
  {
    id: 'code-of-conduct',
    icon: <FaHandshake />,
    titleKey: 'rules.code_of_conduct',
    color: 'from-india-green-500 to-india-green-700',
    items: [
      { q: 'Peaceful Conduct', a: 'All members and office bearers must conduct themselves peacefully and lawfully in all organizational activities and demonstrations.' },
      { q: 'Non-Discrimination', a: 'The organization does not discriminate on basis of caste, religion, gender, language, or region. All workers are equal members.' },
      { q: 'Transparency', a: 'All financial transactions must be documented and audited annually. Members have the right to access financial statements.' },
      { q: 'Confidentiality', a: 'Member information and complaint details are kept strictly confidential. Information is shared only with relevant authorities with consent.' },
      { q: 'Conflict of Interest', a: 'Office bearers must declare and recuse themselves from decisions where they have a personal or financial interest.' },
    ],
  },
  {
    id: 'dispute-resolution',
    icon: <FaShieldAlt />,
    titleKey: 'rules.dispute_resolution',
    color: 'from-chakra-blue to-navy-700',
    items: [
      { q: 'Filing a Complaint', a: 'Members can file complaints online, by phone, or in person at any district office. A unique tracking ID is issued within 24 hours of complaint receipt.' },
      { q: 'Initial Assessment', a: 'All complaints are assessed within 3 working days by our legal team. Cases are categorized by urgency and complexity.' },
      { q: 'Conciliation Process', a: 'AILWSS facilitates conciliation between the worker and employer before escalating to legal action. This resolves 70% of cases within 30 days.' },
      { q: 'Legal Action', a: 'If conciliation fails, our legal team will represent the worker in appropriate forums including Labour Courts, Industrial Tribunals, and High Courts.' },
      { q: 'Appeal Mechanism', a: 'If a member is not satisfied with the resolution, they may appeal to the State Level Committee within 30 days of the decision.' },
    ],
  },
];

const AccordionItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`accordion-item`}>
      <button
        className={`accordion-header w-full text-left ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-sm pr-4">{q}</span>
        {open ? <FaChevronUp className="flex-shrink-0 text-saffron-400" /> : <FaChevronDown className="flex-shrink-0 text-gray-400" />}
      </button>
      <div className={`accordion-body ${open ? 'open' : ''}`}>
        <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
};

const RulesPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="trio-bg-vivid text-white py-10 relative overflow-hidden">
<div className="absolute inset-0 pointer-events-none opacity-5">
          <AshokaChakra size={350} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 chakra-spin" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{t('rules.section_title')}</h1>
          <p className="text-gray-300 text-sm max-w-xl mx-auto">{t('rules.section_subtitle')}</p>
          <div className="flex items-center justify-center gap-0 mx-auto w-32 mt-4">
            <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
            <div className="h-1 flex-1 bg-white opacity-50" />
            <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
          </div>
        </div>
      </section>

      {/* Rules sections */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          {rulesData.map((section) => (
            <div key={section.id} id={section.id}>
              {/* Section header */}
              <div className={`bg-gradient-to-r ${section.color} text-white rounded-xl p-4 mb-3 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className="text-xl opacity-80">{section.icon}</div>
                  <div>
                    <h2 className="text-base font-bold">{t(section.titleKey)}</h2>
                    <p className="text-white/70 text-xs">{section.items.length} guidelines</p>
                  </div>
                </div>
                <button className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">
                  <FaDownload className="text-xs" />
                  {t('rules.download_pdf')}
                </button>
              </div>

              {/* Accordion items */}
              <div>
                {section.items.map((item) => (
                  <AccordionItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick nav */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-2 z-40">
        {rulesData.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="bg-white shadow-md rounded-full w-3 h-3 border-2 border-gray-200 hover:border-saffron-400 transition-colors"
            title={t(s.titleKey)}
          />
        ))}
      </div>
    </div>
  );
};

export default RulesPage;
