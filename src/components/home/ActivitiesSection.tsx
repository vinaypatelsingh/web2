import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaChevronDown } from 'react-icons/fa';

const stateActivities = [
  {
    id: 1,
    state: 'Maharashtra',
    title: 'Maharashtra Labour Rights Convention 2024',
    date: '2024-03-20',
    location: 'Mumbai',
    description: 'Annual state-level convention bringing together 10,000+ workers to discuss policy changes and labour rights.',
    image: '/images/activities/activity-maha.jpg',
    participants: 10000,
  },
  {
    id: 2,
    state: 'Uttar Pradesh',
    title: 'UP Worker Welfare Summit',
    date: '2024-03-15',
    location: 'Lucknow',
    description: 'Multi-district gathering focused on minimum wage implementation and dispute resolution mechanisms.',
    image: '/images/activities/activity-up.jpg',
    participants: 8500,
  },
  {
    id: 3,
    state: 'Gujarat',
    title: 'Industrial Worker Safety Campaign',
    date: '2024-03-10',
    location: 'Ahmedabad',
    description: 'State-wide safety awareness initiative targeting textile and chemical industry workers.',
    image: '/images/activities/activity-gj.jpg',
    participants: 6000,
  },
  {
    id: 4,
    state: 'Tamil Nadu',
    title: 'Garment Workers Solidarity March',
    date: '2024-03-05',
    location: 'Chennai',
    description: 'March and rally demanding better working conditions and overtime pay for garment sector workers.',
    image: '/images/activities/activity-tn.jpg',
    participants: 12000,
  },
];

const STATES_FILTER = ['All States', 'Maharashtra', 'Uttar Pradesh', 'Gujarat', 'Tamil Nadu'];

const ActivitiesSection = () => {
  const { t } = useTranslation();
  const [selectedState, setSelectedState] = useState('All States');

  const filtered = selectedState === 'All States'
    ? stateActivities
    : stateActivities.filter((a) => a.state === selectedState);

  return (
    <section className="py-16 md:py-24 bg-gray-50" id="activities">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-india-green-100 text-india-green-700 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            On the Ground
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-500 mb-3">
            {t('activities.section_title')}
          </h2>
          <p className="text-gray-500 text-sm">{t('activities.section_subtitle')}</p>
          <div className="flex justify-center mt-3">
            <div className="w-24 h-1 bg-gradient-to-r from-saffron-400 to-india-green-500 rounded" />
          </div>
        </div>

        {/* State Level */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-navy-500">{t('activities.state_title')}</h3>
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="input-field w-auto pr-8 appearance-none"
              >
                {STATES_FILTER.map((s) => <option key={s}>{s}</option>)}
              </select>
              <FaChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((activity) => (
              <div
                key={activity.id}
                className="bg-white rounded-xl shadow-sm hover-lift overflow-hidden border border-gray-100 flex"
              >
                {/* Color side bar */}
                <div className="w-2 bg-gradient-to-b from-saffron-400 to-india-green-500 flex-shrink-0" />

                {/* Image */}
                <div className="w-28 h-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {activity.image ? (
                    <img src={activity.image} alt={activity.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center">
                      <FaUsers className="text-white/30 text-3xl" />
                    </div>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <span className="text-xs font-bold text-saffron-500 uppercase mb-1">{activity.state}</span>
                  <h4 className="font-bold text-gray-800 text-sm mb-2 leading-snug">{activity.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                    <span className="flex items-center gap-1">
                      <FaCalendar className="text-saffron-400" />
                      {new Date(activity.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-india-green-500" />
                      {activity.location}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs leading-relaxed flex-1 line-clamp-2">{activity.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-india-green-600 font-semibold">
                      <FaUsers className="inline mr-1" />
                      {activity.participants.toLocaleString('en-IN')} Participants
                    </span>
                    <Link
                      to="/activities"
                      className="text-xs text-saffron-500 font-semibold hover:underline"
                    >
                      {t('activities.view_details')} →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View all activities */}
        <div className="text-center">
          <Link to="/activities" className="btn-green inline-flex items-center gap-2">
            View All Activities →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
