import Header from '../components/Header';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import StatsBanner from '../components/StatsBanner';
import Features from '../components/Features';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Categories />
        <StatsBanner />
        <ProductGrid />
        <Features />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
