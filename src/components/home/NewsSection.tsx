import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaArrowRight, FaNewspaper } from 'react-icons/fa';

const newsData = [
  {
    id: 1,
    category: 'national',
    title: 'Supreme Court Upholds Minimum Wage Rights for Unorganised Workers',
    excerpt: 'In a landmark judgment, the Supreme Court of India has reinforced the minimum wage provisions for workers in the unorganised sector across all states.',
    date: '2024-03-15',
    location: 'New Delhi',
    image: '/images/news/news-1.jpg',
    source: 'Bharat News 44',
  },
  {
    id: 2,
    category: 'national',
    title: 'New Labour Code Implementation: What Workers Need to Know',
    excerpt: 'The central government has released guidelines for implementing the four new labour codes, consolidating 29 existing labour laws for simplified compliance.',
    date: '2024-03-10',
    location: 'India',
    image: '/images/news/news-2.jpg',
    source: 'Bharat News 44',
  },
  {
    id: 3,
    category: 'state',
    title: 'Maharashtra Announces 15% Wage Hike for Construction Workers',
    excerpt: 'The Maharashtra government has announced a significant wage revision for construction workers, effective from April 2024, benefiting over 2 million workers.',
    date: '2024-03-08',
    location: 'Mumbai, Maharashtra',
    image: '/images/news/news-3.jpg',
    source: 'Bharat News 44',
  },
  {
    id: 4,
    category: 'state',
    title: 'UP Labour Department Launches Online Complaint Portal',
    excerpt: 'Uttar Pradesh has launched a new digital platform for workers to file complaints regarding wage disputes and workplace violations from their mobile phones.',
    date: '2024-03-05',
    location: 'Lucknow, UP',
    image: '/images/news/news-4.jpg',
    source: 'State News',
  },
  {
    id: 5,
    category: 'district',
    title: 'AILWSS Hosts Mega Worker Rights Camp in Pune',
    excerpt: 'All India Labour Welfare Sewa Sangh organized a large-scale awareness camp in Pune benefiting over 5,000 workers with free legal consultations.',
    date: '2024-03-03',
    location: 'Pune, Maharashtra',
    image: '/images/news/news-5.jpg',
    source: 'District Bulletin',
  },
  {
    id: 6,
    category: 'district',
    title: 'Free Legal Aid Clinic for Garment Workers in Surat',
    excerpt: 'AILWSS district unit in Surat provided free legal assistance to over 500 garment workers facing wage theft and unfair dismissal.',
    date: '2024-02-28',
    location: 'Surat, Gujarat',
    image: '/images/news/news-6.jpg',
    source: 'District Bulletin',
  },
];

const categoryColors: Record<string, string> = {
  national: 'bg-navy-500 text-white',
  state: 'bg-saffron-400 text-white',
  district: 'bg-india-green-500 text-white',
};

const NewsSection = () => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<'national' | 'state' | 'district' | 'all'>('all');

  const filters = [
    { key: 'all', label: 'All News' },
    { key: 'national', label: t('news.filter_national') },
    { key: 'state', label: t('news.filter_state') },
    { key: 'district', label: t('news.filter_district') },
  ];

  const filtered = activeFilter === 'all'
    ? newsData
    : newsData.filter((n) => n.category === activeFilter);

  return (
    <section className="py-16 md:py-24 bg-white" id="news">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-red-100 text-red-600 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            Live Updates
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-500 mb-3">
            {t('news.section_title')}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm">
            {t('news.section_subtitle')}
          </p>
          <div className="flex justify-center mt-3">
            <div className="w-24 h-1 bg-gradient-to-r from-saffron-400 to-india-green-500 rounded" />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key as any)}
              className={`filter-tab ${activeFilter === f.key ? 'active' : ''}`}
            >
              <FaNewspaper className="inline mr-1.5 text-xs" />
              {f.label}
            </button>
          ))}
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="news-card bg-white rounded-xl shadow-sm hover-lift overflow-hidden border border-gray-100 flex flex-col"
            >
              {/* Thumbnail placeholder or Image */}
              {article.image ? (
                <div className="h-44 relative overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${categoryColors[article.category]}`}>
                      {article.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="h-44 bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'repeating-linear-gradient(45deg, #FF9933 0px, #FF9933 1px, transparent 1px, transparent 20px)' }}
                  />
                  <FaNewspaper className="text-white/40 text-5xl" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${categoryColors[article.category]}`}>
                      {article.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <FaCalendar className="text-saffron-400" />
                    {new Date(article.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-india-green-500" />
                    {article.location}
                  </span>
                </div>

                {/* Source badge */}
                <span className="text-xs text-saffron-600 font-semibold mb-2">{article.source}</span>

                {/* Title */}
                <h3 className="font-bold text-gray-800 mb-2 text-sm leading-snug line-clamp-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-500 text-xs leading-relaxed flex-1 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Read more */}
                <Link
                  to={`/news/${article.id}`}
                  className="inline-flex items-center gap-1.5 text-saffron-500 font-semibold text-xs mt-4 hover:gap-3 transition-all group"
                >
                  {t('news.read_more')}
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform text-xs" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-10">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 btn-navy"
          >
            {t('news.view_all')} <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
