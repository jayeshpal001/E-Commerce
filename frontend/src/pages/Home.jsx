import TopBanner from '../components/TopBanner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FlashSale from '../components/FlashSale';
import CategoryGrid from '../components/CategoryGrid';
import BestSelling from '../components/BestSelling';
import OurProducts from '../components/OurProducts';
import FeaturedBlock from '../components/FeaturedBlock';
import InfoBanner from '../components/InfoBanner';
import SubscribeFooter from '../components/SubscribeFooter';
import MusicPromo from '../components/MusicPromo';

const Home = () => {
  return (
    <>
     
      <HeroSection />
      <FlashSale/>
      <CategoryGrid/>
      <BestSelling/>
      <MusicPromo/>
      <OurProducts/>
      <FeaturedBlock/>
      <InfoBanner/>
     
    </>
  );
};

export default Home;
