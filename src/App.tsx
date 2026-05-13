import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroStrip from './components/HeroStrip';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(200);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f5]" dir="rtl">
      <Navbar
        onMobileMenuToggle={() => setMobileMenuOpen((v) => !v)}
        mobileMenuOpen={mobileMenuOpen}
      />

      <div className="pt-16">
        <HeroStrip />

        <div className="max-w-[1400px] mx-auto flex relative">
          <Sidebar
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            mobileOpen={mobileMenuOpen}
            maxPrice={maxPrice}
            onPriceChange={setMaxPrice}
          />

          <ProductGrid activeCategory={activeCategory} maxPrice={maxPrice} />
        </div>

        <Footer />
      </div>
    </div>
  );
}
