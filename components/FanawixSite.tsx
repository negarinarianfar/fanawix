import { products } from '@/lib/products';
import { withShowcaseAssets } from '@/lib/product-showcase';
import About from './landing/About';
import AILab from './landing/AILab';
import Contact from './landing/Contact';
import Footer from './landing/Footer';
import Header from './landing/Header';
import Hero from './landing/Hero';
import Process from './landing/Process';
import Products from './landing/Products';
import Services from './landing/Services';
import TechStrip from './landing/TechStrip';

export default function FanawixSite() {
  return (
    <main className="relative min-h-screen bg-ink text-zinc-200">
      <div className="noise pointer-events-none fixed inset-0 z-0" />
      <Header />
      <Hero />
      <Products products={products.map(withShowcaseAssets)} />
      <TechStrip />
      <AILab />
      <About />
      <Process />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
