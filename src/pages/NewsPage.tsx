import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaCalendar, FaMapMarkerAlt, FaNewspaper } from 'react-icons/fa';
import AshokaChakra from '../components/shared/AshokaChakra';
import YoutubeEmbed from '../components/shared/YoutubeEmbed';

const allNews = [
  { id: 1, category: 'national', title: 'Supreme Court Upholds Minimum Wage Rights', excerpt: 'Landmark judgment reinforces minimum wage provisions for unorganised sector workers across all states.', date: '2024-03-15', location: 'New Delhi', source: 'Bharat News 44' },
  { id: 2, category: 'national', title: 'New Labour Code Implementation Guidelines Released', excerpt: 'Central government releases implementation guidelines for four new labour codes consolidating 29 laws.', date: '2024-03-10', location: 'India', source: 'Bharat News 44' },
  { id: 3, category: 'state', title: 'Maharashtra Announces 15% Wage Hike for Construction Workers', excerpt: 'Significant wage revision for construction workers effective from April 2024.', date: '2024-03-08', location: 'Mumbai', source: 'Bharat News 44' },
  { id: 4, category: 'state', title: 'UP Labour Department Launches Online Complaint Portal', excerpt: 'New digital platform enables workers to file complaints from mobile phones.', date: '2024-03-05', location: 'Lucknow', source: 'State News' },
  { id: 5, category: 'district', title: 'AILWSS Hosts Mega Worker Rights Camp in Pune', excerpt: 'Large-scale awareness camp benefiting over 5,000 workers with free legal consultations.', date: '2024-03-03', location: 'Pune', source: 'District Bulletin' },
  { id: 6, category: 'district', title: 'Free Legal Aid Clinic for Garment Workers in Surat', excerpt: 'AILWSS provided free legal assistance to over 500 garment workers.', date: '2024-02-28', location: 'Surat', source: 'District Bulletin' },
  { id: 7, category: 'national', title: 'ESIC Expands Coverage to Contract Workers', excerpt: 'Employee State Insurance Corporation extends medical coverage to contract and gig workers.', date: '2024-02-25', location: 'India', source: 'Bharat News 44' },
  { id: 8, category: 'state', title: 'Karnataka IT Workers Demand Better Leave Policies', excerpt: 'Tech sector workers unite to demand mandatory paid leaves and mental health support.', date: '2024-02-20', location: 'Bengaluru', source: 'State News' },
  { id: 9, category: 'national', title: 'Centre Launches Shram Suvidha 2.0 Portal', excerpt: 'Updated single-window platform for labour law compliance and worker registration.', date: '2024-02-18', location: 'India', source: 'Bharat News 44' },
];

const categoryColors: Record<string, string> = {
  national: 'bg-navy-500 text-white',
  state: 'bg-saffron-400 text-white',
  district: 'bg-india-green-500 text-white',
};

const NewsPage = () => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { key: 'all', label: 'All News' },
    { key: 'national', label: t('news.filter_national') },
    { key: 'state', label: t('news.filter_state') },
    { key: 'district', label: t('news.filter_district') },
  ];

  const filtered = activeFilter === 'all' ? allNews : allNews.filter((n) => n.category === activeFilter);

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="trio-bg-vivid text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <AshokaChakra size={350} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 chakra-spin" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{t('news.section_title')}</h1>
          <p className="text-saffron-300">{t('news.section_subtitle')}</p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 justify-center">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`filter-tab ${activeFilter === f.key ? 'active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* News grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article key={article.id} className="news-card bg-white rounded-xl shadow-sm hover-lift overflow-hidden border border-gray-100">
                <div className="h-40 trio-bg-vivid flex items-center justify-center relative overflow-hidden">
                  <FaNewspaper className="text-white/20 text-5xl" />
                  <div className="absolute bottom-3 left-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${categoryColors[article.category]}`}>
                      {article.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs text-saffron-500 font-semibold">{article.source}</span>
                  <h2 className="font-bold text-gray-800 mt-1 mb-2 text-sm leading-snug">{article.title}</h2>
                  <p className="text-gray-500 text-xs mb-3 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><FaCalendar className="text-saffron-400" />{new Date(article.date).toLocaleDateString('en-IN')}</span>
                    <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-india-green-500" />{article.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">{t('news.youtube_title')}</h2>
            <p className="text-gray-400 text-sm">Watch latest videos from Bharat News 44</p>
          </div>
          <YoutubeEmbed />
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
