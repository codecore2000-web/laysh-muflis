import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

interface ProductGridProps {
  activeCategory: string;
  maxPrice: number;
}

const filterChips = ['الكل', 'الأرخص', 'الأغلى', 'الأحدث', 'الأكثر تقييماً'];

export default function ProductGrid({ activeCategory, maxPrice }: ProductGridProps) {
  const [activeChip, setActiveChip] = useState('الكل');
  const [loading] = useState(false);

  const filtered = products.filter((p) => {
    const numericPrice = parseFloat(p.price.replace('$', ''));
    const categoryMatch = activeCategory === 'الكل' || p.category === activeCategory;
    const priceMatch = numericPrice <= maxPrice;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="flex-1 min-w-0 py-6 px-4 lg:px-6">
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterChips.map((chip) => (
          <button
            key={chip}
            onClick={() => setActiveChip(chip)}
            className={`px-4 py-1.5 rounded-full text-sm font-bold border transition-all duration-150 ${
              activeChip === chip
                ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm'
                : 'bg-white text-[#64748b] border-[#e5e3df] hover:border-[#334155] hover:text-[#334155]'
            }`}
          >
            {chip}
          </button>
        ))}
        <span className="mr-auto text-sm font-bold text-[#94a3b8] self-center">
          {filtered.length} منتج
        </span>
      </div>

      {/* Section heading */}
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-xl font-black text-[#0f172a]">
          {activeCategory === 'الكل' ? 'جميع المنتجات الغريبة 🎲' : activeCategory}
        </h2>
        <div className="flex-1 h-px bg-[#e5e3df]" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
        {filtered.map((product) => (
          <div
            key={product.id}
            className={product.wide ? 'col-span-2' : ''}
          >
            <ProductCard product={product} wide={product.wide} />
          </div>
        ))}
      </div>

      {/* Infinite scroll loader */}
      <div className="flex flex-col items-center gap-3 mt-10 py-8">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-[#2563eb] animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
        <p className="text-sm font-bold text-[#64748b]">
          {loading ? 'يتم التحميل...' : 'جاري تحميل المزيد من الغرائب...'}
        </p>
      </div>
    </div>
  );
}
