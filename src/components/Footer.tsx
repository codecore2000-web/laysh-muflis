export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-[1400px] mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="text-2xl font-black">💸 ليش مفلس؟</div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            {['من نحن', 'سياسة الخصوصية', 'اتصل بنا', 'الشروط والأحكام'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-[#64748b] hover:text-white transition-colors font-semibold"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[#64748b] font-semibold">
          <span>صُنع بـ ❤️ وقهوة كثيرة · روابط أمازون قد تحتوي على عمولة</span>
          <span>© {new Date().getFullYear()} ليش مفلس؟ — كل الحقوق محفوظة</span>
        </div>

        {/* Affiliate Disclaimer */}
        <div className="mt-4 pt-4 border-t border-white/5 text-center">
          <p className="text-xs text-[#475569] leading-relaxed">
            نحن نشارك في برنامج Amazon Associates للتسويق بالعمولة. عند شرائك عبر روابطنا قد نحصل على عمولة بدون أي تكلفة إضافية عليك.
          </p>
        </div>
      </div>
    </footer>
  );
}
