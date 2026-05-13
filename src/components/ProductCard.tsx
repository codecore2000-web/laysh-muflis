import { useState } from 'react';
import { Heart, ExternalLink } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  wide?: boolean;
}

const badgeColors: Record<string, string> = {
  '🔥 ترند': 'bg-orange-100 text-orange-700',
  '✨ جديد': 'bg-sky-100 text-sky-700',
  '😂 فايرال': 'bg-yellow-100 text-yellow-700',
  '🔮 غريب': 'bg-emerald-100 text-emerald-700',
};

export default function ProductCard({ product, wide }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  const handleBuy = () => {
    if (product.link) {
      window.open(product.link, '_blank', 'noopener,noreferrer');
    }
  };

  const badgeClass = badgeColors[product.badge] || 'bg-gray-100 text-gray-700';

  return (
    <div
      className={`group bg-white rounded-2xl border border-[#e5e3df] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col ${
        wide ? 'sm:col-span-2 sm:flex-row' : ''
      }`}
    >
      {/* Image area */}
      <div
        className={`relative flex items-center justify-center shrink-0 overflow-hidden ${
          wide ? 'sm:w-64 min-h-[200px] sm:min-h-0 h-48 sm:h-auto' : 'h-44'
        }`}
        style={{ backgroundColor: product.bg }}
      >
        {/* Badge */}
        <span
          className={`absolute top-3 right-3 text-xs font-black px-2.5 py-1 rounded-full ${badgeClass} shadow-sm`}
        >
          {product.badge}
        </span>

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className={`absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-110 ${
            wishlisted ? 'bg-red-50' : 'bg-white/80 backdrop-blur-sm'
          }`}
          aria-label="المفضلة"
        >
          <Heart
            size={16}
            className={wishlisted ? 'text-red-500 fill-red-500' : 'text-[#64748b]'}
          />
        </button>

        {/* Emoji */}
        <span
          className={`select-none transition-transform duration-300 group-hover:scale-110 ${
            wide ? 'text-[100px] sm:text-[120px]' : 'text-7xl'
          }`}
        >
          {product.emoji}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category */}
        <span className="text-xs font-black text-[#2563eb] uppercase tracking-wide">
          {product.category}
        </span>

        {/* Title */}
        <h3
          className={`font-black text-[#0f172a] leading-snug ${
            wide ? 'text-xl sm:text-2xl' : 'text-base'
          }`}
        >
          {product.title}
        </h3>

        {/* Description */}
        <p className={`text-[#64748b] leading-relaxed font-semibold flex-1 ${wide ? 'text-sm sm:text-base' : 'text-sm'}`}>
          {product.desc}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-2 pt-3 border-t border-[#f1f5f9]">
          <div className="flex flex-col">
            <span className={`font-black text-[#0f172a] ${wide ? 'text-2xl' : 'text-xl'}`}>
              {product.price}
            </span>
            <span className="text-xs text-[#94a3b8] font-semibold">شحن مجاني</span>
          </div>

          <button
            onClick={handleBuy}
            className="flex items-center gap-1.5 font-black text-sm px-4 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md shrink-0 bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
          >
            <ExternalLink size={14} />
            <span>اشتري الآن ←</span>
          </button>
        </div>
      </div>
    </div>
  );
}
