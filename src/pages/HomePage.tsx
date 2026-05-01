import HeroBanner from '../components/home/HeroBanner';
import AboutOwner from '../components/home/AboutOwner';
import NewsSection from '../components/home/NewsSection';
import ComplaintBox from '../components/home/ComplaintBox';
import ActivitiesSection from '../components/home/ActivitiesSection';
import MembershipCTA from '../components/home/MembershipCTA';
import YoutubeSection from '../components/home/YoutubeSection';

const HomePage = () => {
  return (
    <>
      <HeroBanner />
      <AboutOwner />
      <NewsSection />
      <YoutubeSection />
      <ActivitiesSection />
      <MembershipCTA />
      <ComplaintBox />
    </>
  );
};

export default HomePage;
