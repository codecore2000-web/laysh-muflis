export interface Product {
  id: number;
  wide?: boolean;
  emoji: string;
  bg: string;
  badge: string;
  category: string;
  title: string;
  desc: string;
  price: string;
  link?: string;
}

export const products: Product[] = [
  {
    id: 1,
    wide: true,
    emoji: "🦆",
    bg: "#fef9ec",
    badge: "🔥 ترند",
    category: "مقالب وضحكات",
    title: "بطة مطاطية تصرخ بصوت رجل",
    desc: "بدل الصوت المعتاد، هذي البطة بتصرخ 'نووو!!' بصوت رجل مرعوب. مثالية لإزعاج الجيران",
    price: "$14.99",
    link: "https://www.amazon.com",
  },
  {
    id: 2,
    emoji: "🧦",
    bg: "#f0f9ff",
    badge: "✨ جديد",
    category: "موضة غريبة",
    title: "جوارب تعبّر عن حالتك النفسية",
    desc: "١٢ حالة نفسية، ١٢ جورب. أخيراً ملابس تتكلم عنك",
    price: "$12.00",
    link: "https://www.amazon.com",
  },
  {
    id: 3,
    emoji: "🌮",
    bg: "#fdf2f8",
    badge: "😂 فايرال",
    category: "فوضى المطبخ",
    title: "ظرف بريد على شكل طاكو",
    desc: "لأن دفع الفواتير يجب أن يبدو لذيذاً على الأقل. أهلاً بك في الحياة",
    price: "$8.50",
    link: "https://www.amazon.com",
  },
  {
    id: 4,
    emoji: "🥄",
    bg: "#f0fdf4",
    badge: "🔮 غريب",
    category: "غرائب المنزل",
    title: "ملعقة بوجه صارم تراقبك وأنت تاكل",
    desc: "تعرف عن الأكلة الثانية. وتحكم عليك بصمت مطبق",
    price: "$9.99",
    link: "https://www.amazon.com",
  },
  {
    id: 5,
    emoji: "🎮",
    bg: "#fff7ed",
    badge: "🔥 ترند",
    category: "حيوانات بمعايير",
    title: "يد تحكم PS5 مصغرة — لقطتك",
    desc: "قطتك أصلاً أحسن منك في الألعاب. الآن صار رسمياً",
    price: "$24.99",
    link: "https://www.amazon.com",
  },
  {
    id: 6,
    emoji: "🌵",
    bg: "#f5f3ff",
    badge: "✨ جديد",
    category: "العناية بالنفس (نوعاً ما)",
    title: "كاكتوس بتعبير 'خليني وحدي'",
    desc: "رفيق المكتب المثالي. صيانة أقل، عدوانية أكثر. أنت بشكل آخر",
    price: "$19.99",
    link: "https://www.amazon.com",
  },
  {
    id: 7,
    emoji: "☂️",
    bg: "#ecfeff",
    badge: "😂 فايرال",
    category: "مقالب وضحكات",
    title: "مظلة بعيون ضخمة مرعبة",
    desc: "المطر حزين. هذي المظلة ترفض الحزن بصوت عالٍ جداً",
    price: "$21.00",
    link: "https://www.amazon.com",
  },
  {
    id: 8,
    emoji: "🧸",
    bg: "#fef2f2",
    badge: "🔮 غريب",
    category: "هدايا الـ Geeks",
    title: "دمية تكرر أفكارك بصوت أعلى",
    desc: "اضغط البطن. تضخيم. صوتك الداخلي أصبح جسداً وهو مقلق",
    price: "$17.99",
    link: "https://www.amazon.com",
  },
  {
    id: 9,
    emoji: "🖨️",
    bg: "#fef9ec",
    badge: "🔥 ترند",
    category: "هدايا الـ Geeks",
    title: "طابعة صغيرة تطبع الأعذار فقط",
    desc: "ورق حراري. ٢٠٠ عذر جاهز. بلوتوث. للمحترفين فقط",
    price: "$34.99",
    link: "https://www.amazon.com",
  },
  {
    id: 10,
    emoji: "🐟",
    bg: "#f0fdf4",
    badge: "✨ جديد",
    category: "فوضى المطبخ",
    title: "زجاجات صلصة صويا بشكل سمكة (٨ قطع)",
    desc: "مفيدة من الناحية التقنية. مزعجة بصرياً. السوشي لن يكون كما كان",
    price: "$11.50",
    link: "https://www.amazon.com",
  },
];

export const categories = [
  { icon: "🛒", name: "الكل", count: "300+" },
  { icon: "🔥", name: "الأكثر رواجاً", count: "48" },
  { icon: "🎁", name: "هدايا الـ Geeks", count: "89" },
  { icon: "💀", name: "خذ فلوسي بسرعة", count: "62" },
  { icon: "🏠", name: "غرائب المنزل", count: "204" },
  { icon: "🐾", name: "حيوانات بمعايير", count: "76" },
  { icon: "😂", name: "مقالب وضحكات", count: "137" },
  { icon: "🍕", name: "فوضى المطبخ", count: "95" },
];
