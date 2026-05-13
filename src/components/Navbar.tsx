import { useState, useEffect } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';

interface NavbarProps {
  onMobileMenuToggle: () => void;
  mobileMenuOpen: boolean;
}

export default function Navbar({ onMobileMenuToggle, mobileMenuOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : 'border-b border-[#e5e3df]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-4">
        {/* Mobile menu toggle */}
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-[#334155]"
          aria-label="القائمة"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Logo */}
        <a href="#" className="flex items-center gap-1 shrink-0">
          <span className="text-2xl font-black text-[#334155] leading-none tracking-tight">
            💸 ليش مفلس؟
          </span>
        </a>

        {/* Nav links — hidden on small screens */}
        <nav className="hidden lg:flex items-center gap-1 mr-4">
          {['أغرب المنتجات', 'هدايا', 'الأكثر مشاركة', 'جديد'].map((link) => (
            <a
              key={link}
              href="#"
              className="px-3 py-2 rounded-lg text-[15px] font-semibold text-[#64748b] hover:text-[#334155] hover:bg-gray-50 transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search bar */}
        <div className="hidden sm:flex items-center gap-2 bg-[#f8f7f5] border border-[#e5e3df] rounded-full px-4 py-2 w-52 lg:w-64 focus-within:border-[#2563eb] focus-within:bg-white transition-colors">
          <Search size={16} className="text-[#64748b] shrink-0" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="ابحث عن الغريب..."
            className="bg-transparent text-sm text-[#334155] placeholder-[#94a3b8] outline-none w-full text-right"
            dir="rtl"
          />
        </div>

        {/* CTA */}
        <button className="hidden sm:flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm px-4 py-2 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-md shrink-0">
          <Bell size={14} />
          <span>اشترك بالنشرة</span>
        </button>
      </div>
    </header>
  );
}
