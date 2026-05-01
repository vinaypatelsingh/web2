import { useTranslation } from 'react-i18next';
import { FaYoutube } from 'react-icons/fa';

interface YoutubeEmbedProps {
  videoIds?: string[];
  channelUrl?: string;
  playlistId?: string;
  compact?: boolean;
}

// Sample video IDs — replace with real channel videos
const DEFAULT_VIDEOS = [
  { id: 'dQw4w9WgXcQ', title: 'Labour Rights Awareness Campaign 2024' },
  { id: '9bZkp7q19f0', title: 'National Workers Summit - Keynote Address' },
  { id: 'kJQP7kiw5Fk', title: 'Worker Safety Standards - Know Your Rights' },
  { id: 'OPf0YbXqDm0', title: 'Annual Report & Achievements 2024' },
  { id: 'fLexgOxsZu0', title: 'Wage Dispute Resolution Workshop' },
  { id: 'CevxZvSJLk8', title: 'Women Workers Empowerment Drive' },
];

const YoutubeEmbed = ({ videoIds, channelUrl = 'https://youtube.com/@BharatNews44', compact = false }: YoutubeEmbedProps) => {
  const { t } = useTranslation();
  const videos = videoIds
    ? videoIds.map((id, i) => ({ id, title: DEFAULT_VIDEOS[i]?.title || `Video ${i + 1}` }))
    : DEFAULT_VIDEOS;

  const displayVideos = compact ? videos.slice(0, 3) : videos.slice(0, 6);

  return (
    <div className="w-full">
      <div className={`grid gap-6 ${compact ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
        {displayVideos.map((video) => (
          <div
            key={video.id}
            className="rounded-xl overflow-hidden shadow-lg hover-lift bg-white border border-gray-100"
          >
            <div className="relative aspect-video bg-gray-900">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            <div className="p-3 border-t-2 border-saffron-400">
              <p className="text-sm font-semibold text-gray-800 line-clamp-2">{video.title}</p>
              <div className="flex items-center gap-1 mt-1">
                <FaYoutube className="text-red-600 text-sm" />
                <span className="text-xs text-gray-500">Bharat News 44</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <FaYoutube className="text-xl" />
          <span>{t('news.youtube_btn')}</span>
        </a>
      </div>
    </div>
  );
};

export default YoutubeEmbed;
