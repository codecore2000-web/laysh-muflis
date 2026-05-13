import { useState } from 'react';
import { Bell } from 'lucide-react';
import { categories } from '../data/products';

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  mobileOpen: boolean;
  maxPrice: number;
  onPriceChange: (val: number) => void;
}

export default function Sidebar({ activeCategory, onCategoryChange, mobileOpen, maxPrice, onPriceChange }: SidebarProps) {
  const [email, setEmail] = useState('');

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" />
      )}

      <aside
        className={`
          fixed lg:sticky top-16 right-0 h-[calc(100vh-4rem)] w-[220px] bg-white border-l border-[#e5e3df]
          overflow-y-auto z-40 transition-transform duration-300 shrink-0
          ${mobileOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-4 space-y-6">
          {/* Categories */}
          <div>
            <h2 className="text-xs font-black text-[#64748b] uppercase tracking-widest mb-3">
              تصفح الفئات
            </h2>
            <ul className="space-y-0.5">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => onCategoryChange(cat.name)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 text-right ${
                      activeCategory === cat.name
                        ? 'bg-[#2563eb] text-white shadow-sm'
                        : 'text-[#334155] hover:bg-[#f8f7f5]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                        activeCategory === cat.name
                          ? 'bg-white/20 text-white'
                          : 'bg-[#f1f5f9] text-[#64748b]'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price filter */}
          <div>
            <h2 className="text-xs font-black text-[#64748b] uppercase tracking-widest mb-3">
              فلتر السعر
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold text-[#334155]">
                <span>$0</span>
                <span>${maxPrice}</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                value={maxPrice}
                onChange={(e) => onPriceChange(Number(e.target.value))}
                className="w-full h-1.5 bg-[#e5e3df] rounded-full appearance-none cursor-pointer accent-[#2563eb]"
                dir="ltr"
              />
              <div className="flex gap-2 flex-wrap">
                {['أقل من $10', '$10-$30', '$30+'].map((chip) => (
                  <button
                    key={chip}
                    className="px-2.5 py-1 text-xs font-bold rounded-full border border-[#e5e3df] text-[#64748b] hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Promo box */}
          <div className="bg-[#0f172a] rounded-xl p-4 text-white">
            <div className="text-base font-black mb-1">النشرة الأسبوعية 🎉</div>
            <p className="text-xs text-[#94a3b8] leading-relaxed mb-3">
              أغرب 5 منتجات كل جمعة. مجاناً.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="بريدك الإلكتروني"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-[#2563eb] transition-colors mb-2 text-right"
              dir="rtl"
            />
            <button className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-1.5">
              <Bell size={14} />
              اشترك الآن
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
