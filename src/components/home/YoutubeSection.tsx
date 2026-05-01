import { useTranslation } from 'react-i18next';
import YoutubeEmbed from '../shared/YoutubeEmbed';

const YoutubeSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-20 bg-gray-900" id="youtube">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-red-900/40 text-red-400 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-3">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            YouTube Channel
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {t('news.youtube_title')}
          </h2>
          <p className="text-gray-400 text-sm">Bharat News 44 — Official Channel of AILWSS</p>
          <div className="flex justify-center mt-3">
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 rounded" />
          </div>
        </div>
        <YoutubeEmbed />
      </div>
    </section>
  );
};

export default YoutubeSection;
