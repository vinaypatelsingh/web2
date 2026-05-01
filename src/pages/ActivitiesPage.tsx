import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaChevronDown } from 'react-icons/fa';
import AshokaChakra from '../components/shared/AshokaChakra';

const stateActivities = [
  { id: 1, state: 'Maharashtra', title: 'Maharashtra Labour Rights Convention 2024', date: '2024-03-20', location: 'Mumbai', description: 'Annual state-level convention bringing together 10,000+ workers to discuss policy changes and labour rights advocacy strategies.', participants: 10000 },
  { id: 2, state: 'Uttar Pradesh', title: 'UP Worker Welfare Summit', date: '2024-03-15', location: 'Lucknow', description: 'Multi-district gathering focused on minimum wage implementation and dispute resolution mechanisms.', participants: 8500 },
  { id: 3, state: 'Gujarat', title: 'Industrial Worker Safety Campaign', date: '2024-03-10', location: 'Ahmedabad', description: 'State-wide safety awareness initiative targeting textile and chemical industry workers.', participants: 6000 },
  { id: 4, state: 'Tamil Nadu', title: 'Garment Workers Solidarity March', date: '2024-03-05', location: 'Chennai', description: 'March and rally demanding better working conditions and overtime pay for garment sector workers.', participants: 12000 },
  { id: 5, state: 'Rajasthan', title: 'Mining Worker Rights Forum', date: '2024-02-28', location: 'Jodhpur', description: 'Forum addressing safety violations and compensation rights for mining sector workers.', participants: 3500 },
  { id: 6, state: 'West Bengal', title: 'Jute Industry Worker Rally', date: '2024-02-20', location: 'Kolkata', description: 'Mega rally demanding fair wages and social security for jute mill workers.', participants: 15000 },
];

const districtActivities = [
  { id: 1, state: 'Maharashtra', district: 'Pune', title: 'Free Legal Aid Camp - Pune', date: '2024-03-03', location: 'Pune', description: 'Free legal consultations for 5,000+ workers on wage disputes and workplace rights.', participants: 5000 },
  { id: 2, state: 'Gujarat', district: 'Surat', title: 'Garment Worker Legal Clinic - Surat', date: '2024-02-28', location: 'Surat', description: 'Legal assistance for garment workers facing wage theft and unfair dismissal.', participants: 500 },
  { id: 3, state: 'Uttar Pradesh', district: 'Noida', title: 'IT/ITES Worker Awareness Drive - Noida', date: '2024-02-22', location: 'Noida', description: 'Awareness drive for technology sector workers on contractual rights and benefits.', participants: 2000 },
  { id: 4, state: 'Maharashtra', district: 'Nashik', title: 'Agricultural Worker Support Camp - Nashik', date: '2024-02-18', location: 'Nashik', description: 'Support camp providing guidance on seasonal worker rights and welfare schemes.', participants: 3000 },
];

const ALL_STATES = ['All States', 'Maharashtra', 'Uttar Pradesh', 'Gujarat', 'Tamil Nadu', 'Rajasthan', 'West Bengal'];

const ActivitiesPage = () => {
  const { t } = useTranslation();
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrictState, setSelectedDistrictState] = useState('All States');

  const filteredState = selectedState === 'All States'
    ? stateActivities
    : stateActivities.filter((a) => a.state === selectedState);

  const filteredDistrict = selectedDistrictState === 'All States'
    ? districtActivities
    : districtActivities.filter((a) => a.state === selectedDistrictState);

  const ActivityCard = ({ activity }: { activity: typeof stateActivities[0] }) => (
    <div className="bg-white rounded-xl shadow-sm hover-lift overflow-hidden border border-gray-100">
      <div className="h-36 bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FF9933 0px, #FF9933 1px, transparent 1px, transparent 20px)' }}
        />
        <FaUsers className="text-white/30 text-5xl" />
        <div className="absolute bottom-3 left-3">
          <span className="bg-saffron-400 text-white text-xs font-bold px-2 py-1 rounded">{activity.state}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-gray-800 mb-2 text-sm leading-snug">{activity.title}</h3>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><FaCalendar className="text-saffron-400" />{new Date(activity.date).toLocaleDateString('en-IN')}</span>
          <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-india-green-500" />{activity.location}</span>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed mb-3">{activity.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-india-green-600 font-semibold">
            <FaUsers className="inline mr-1" />
            {activity.participants.toLocaleString('en-IN')} Participants
          </span>
          <span className="text-xs text-saffron-500 font-semibold cursor-pointer hover:underline">
            {t('activities.view_details')} →
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-india-green-700 to-navy-700 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <AshokaChakra size={350} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 chakra-spin" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{t('activities.section_title')}</h1>
          <p className="text-green-200">{t('activities.section_subtitle')}</p>
        </div>
      </section>

      {/* State Level */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-500">{t('activities.state_title')}</h2>
              <p className="text-gray-500 text-sm mt-1">Activities organized at state level across India</p>
            </div>
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="input-field w-auto pr-8 appearance-none"
              >
                {ALL_STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredState.map((a) => <ActivityCard key={a.id} activity={a} />)}
          </div>
        </div>
      </section>

      {/* District Level */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-navy-500">{t('activities.district_title')}</h2>
              <p className="text-gray-500 text-sm mt-1">Ground-level activities across districts</p>
            </div>
            <div className="relative">
              <select
                value={selectedDistrictState}
                onChange={(e) => setSelectedDistrictState(e.target.value)}
                className="input-field w-auto pr-8 appearance-none"
              >
                {ALL_STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDistrict.map((a) => (
              <div key={a.id} className="bg-white rounded-xl shadow-sm hover-lift overflow-hidden border border-gray-100 flex">
                <div className="w-2 bg-gradient-to-b from-india-green-500 to-saffron-400 flex-shrink-0" />
                <div className="p-5 flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-india-green-100 text-india-green-700 text-xs font-bold px-2 py-0.5 rounded">{a.state}</span>
                    <span className="text-gray-400 text-xs">›</span>
                    <span className="bg-saffron-100 text-saffron-700 text-xs font-bold px-2 py-0.5 rounded">{a.district}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm mb-2">{a.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                    <span className="flex items-center gap-1"><FaCalendar className="text-saffron-400" />{new Date(a.date).toLocaleDateString('en-IN')}</span>
                    <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-india-green-500" />{a.location}</span>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed">{a.description}</p>
                  <span className="text-xs text-india-green-600 font-semibold mt-2 inline-block">
                    <FaUsers className="inline mr-1" />{a.participants.toLocaleString('en-IN')} Participants
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ActivitiesPage;
