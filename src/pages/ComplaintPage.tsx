import ComplaintBox from '../components/home/ComplaintBox';
import { useTranslation } from 'react-i18next';
import { FaSearch, FaFileAlt, FaCheckCircle, FaClock, FaGavel, FaShieldAlt, FaHandshake, FaChartLine } from 'react-icons/fa';
import { useState } from 'react';

const steps = [
  {
    icon: <FaFileAlt />,
    step: '01',
    title: 'File Complaint',
    desc: 'Submit your complaint with complete details',
    color: '#FF9933',
  },
  {
    icon: <FaClock />,
    step: '02',
    title: 'Review',
    desc: 'Our expert team reviews within 3 working days',
    color: '#ffffff',
  },
  {
    icon: <FaHandshake />,
    step: '03',
    title: 'Conciliation',
    desc: 'We facilitate fair dispute resolution',
    color: '#138808',
  },
  {
    icon: <FaChartLine />,
    step: '04',
    title: 'Resolution',
    desc: 'Track status with your unique complaint ID',
    color: '#FF9933',
  },
];

const ComplaintPage = () => {
  const { t } = useTranslation();
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackingResult, setTrackingResult] = useState<null | { status: string; date: string }>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingQuery.startsWith('CMP-')) {
      setTrackingResult({ status: 'Under Review', date: new Date().toLocaleDateString('en-IN') });
    } else {
      alert('Invalid complaint ID. Please enter a valid ID starting with CMP-');
    }
  };

  return (
    <div className="min-h-screen">

      {/* ════════════════════════════════════
          HERO BANNER
      ════════════════════════════════════ */}
      <section className="relative trio-bg-vivid text-white py-16 overflow-hidden">

        {/* Background decorative circles */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#FF9933] opacity-5 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#138808] opacity-5 translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full border border-white/5 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] rounded-full border border-white/3 -translate-x-1/2 -translate-y-1/2" />

        {/* Tricolor left accent bar */}


        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">

          {/* Icon badge */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FF9933] shadow-lg shadow-orange-900/40 mb-5">
            <FaGavel className="text-white text-2xl" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight tracking-tight">
            <span className="text-white">File a </span>
            <span className="text-[#FF9933]">Complaint</span>
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-gray-300 font-medium mb-2 max-w-2xl mx-auto">
            We are here to help you resolve your labour issues
          </p>
          <p className="text-sm text-gray-500 mb-8 max-w-xl mx-auto">
            Every complaint is reviewed by our expert legal team. Your rights matter — speak up confidently.
          </p>

          {/* Tricolor divider */}
          <div className="flex items-center justify-center gap-0 mx-auto w-36 mb-8">
            <div className="h-1 flex-1 bg-[#FF9933] rounded-l-full" />
            <div className="h-1 flex-1 bg-white" />
            <div className="h-1 flex-1 bg-[#138808] rounded-r-full" />
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold">
            {[
              { icon: <FaShieldAlt />, label: '100% Confidential', color: '#FF9933' },
              { icon: <FaClock />, label: '3-Day Response', color: '#ffffff' },
              { icon: <FaCheckCircle />, label: '15,000+ Cases Resolved', color: '#138808' },
            ].map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"
                style={{ color: b.color }}
              >
                {b.icon}
                <span className="text-gray-200">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          PROCESS STEPS
      ════════════════════════════════════ */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-center text-lg font-bold text-gray-800 mb-8 uppercase tracking-widest text-sm text-gray-400">
            How It Works
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="absolute top-6 left-[12.5%] right-[12.5%] h-0.5 hidden md:block"
              style={{ background: 'linear-gradient(90deg, #FF9933, #ffffff, #138808)' }}
            />
            {steps.map((item) => (
              <div key={item.step} className="text-center relative z-10">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mx-auto mb-3 shadow-md"
                  style={{ background: '#0d0d1a', color: item.color, boxShadow: `0 4px 14px ${item.color}33` }}
                >
                  {item.icon}
                </div>
                <div className="text-xs font-bold mb-1" style={{ color: item.color }}>STEP {item.step}</div>
                <div className="font-bold text-gray-800 text-sm mb-1">{item.title}</div>
                <div className="text-gray-500 text-xs leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          TRACK COMPLAINT
      ════════════════════════════════════ */}
      <section className="py-10" style={{ background: '#f7f8fc' }}>
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#0d0d1a] flex items-center justify-center">
                <FaSearch className="text-[#FF9933] text-sm" />
              </div>
              <h2 className="text-base font-bold text-gray-800">Track Your Complaint</h2>
            </div>
            {/* Tricolor micro stripe */}
            <div className="flex h-0.5 mb-5 rounded overflow-hidden">
              <div className="flex-1 bg-[#FF9933]" />
              <div className="flex-1 bg-gray-200" />
              <div className="flex-1 bg-[#138808]" />
            </div>
            <form onSubmit={handleTrack} className="flex gap-3">
              <input
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
                placeholder="Enter Complaint ID (e.g. CMP-12345678)"
                className="input-field flex-1 text-sm"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-md whitespace-nowrap"
                style={{ background: '#0d0d1a' }}
              >
                Track
              </button>
            </form>
            {trackingResult && (
              <div className="mt-4 bg-gray-50 rounded-xl p-4 border-l-4 border-[#FF9933]">
                <div className="flex items-center gap-3">
                  <FaClock className="text-[#FF9933] text-xl flex-shrink-0" />
                  <div>
                    <div className="font-bold text-gray-800 text-sm">Complaint ID: {trackingQuery}</div>
                    <div className="text-sm text-gray-500 mt-0.5">
                      Status: <span className="text-[#FF9933] font-semibold">{trackingResult.status}</span>
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">Last updated: {trackingResult.date}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          MAIN FORM
      ════════════════════════════════════ */}
      <ComplaintBox />
    </div>
  );
};

export default ComplaintPage;
