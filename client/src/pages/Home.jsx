import Hero from '../components/Hero.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';
import Marquee from '../components/Marquee.jsx';
import NewArrivals from '../components/NewArrivals.jsx';
import OurVibe from '../components/OurVibe.jsx';
import Testimonials from '../components/Testimonials.jsx';
import FAQ from '../components/FAQ.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <Marquee />
      <NewArrivals />
      <OurVibe />
      <Testimonials />
      <FAQ />
    </>
  );
}
