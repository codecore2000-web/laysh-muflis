export default function HeroStrip() {
  const stats = [
    { value: '+300', label: 'منتج غريب' },
    { value: '١٢٤٧', label: 'شخص ضحك اليوم' },
    { value: '٩٩٪', label: 'ندم بعد الشراء' },
  ];

  return (
    <div className="bg-gradient-to-l from-[#0f172a] to-[#1e3a5f] text-white py-10 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Text */}
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight mb-2">
              منتجات غريبة ما تعرف إنك محتاجها
            </h1>
            <p className="text-[#94a3b8] text-base sm:text-lg font-semibold">
              أغرب ما ابتكرته البشرية — كله على أمازون
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 sm:gap-8 flex-wrap">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white leading-none">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#94a3b8] font-semibold mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrolling ticker */}
        <div className="mt-6 overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap text-sm text-[#64748b] font-semibold">
            {['🦆 بطة صارخة', '🌮 ظرف طاكو', '🧦 جوارب للقلق', '🥄 ملعقة حكيمة', '🎮 يد تحكم للقطط', '🌵 كاكتوس متبرم', '☂️ مظلة مرعبة', '🧸 دمية مزعجة'].map((item, i) => (
              <span key={i} className="text-[#94a3b8]">{item} · </span>
            ))}
            {['🦆 بطة صارخة', '🌮 ظرف طاكو', '🧦 جوارب للقلق', '🥄 ملعقة حكيمة', '🎮 يد تحكم للقطط', '🌵 كاكتوس متبرم', '☂️ مظلة مرعبة', '🧸 دمية مزعجة'].map((item, i) => (
              <span key={`dup-${i}`} className="text-[#94a3b8]">{item} · </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
