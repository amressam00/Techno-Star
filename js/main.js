// particles.js (اختياري - لو موجود خليه)
if (document.getElementById('particles-js')) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 80 },
      color: { value: "#00ffff" },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: "#00ffff", opacity: 0.4, width: 1 },
      move: { enable: true, speed: 2 }
    },
    interactivity: { detect_on: "canvas", events: { onhover: { enable: true, mode: "repulse" } } }
  });
}

// نظام اللغات النهائي (شغال 100000%)
const translations = {
  ar: {
    page_title: "أردوينو ماستر برو | Arduino Master Pro",
    home: "الرئيسية", projects: "المشاريع", courses: "الكورسات", contact: "تواصل معنا",
    hero_title: "تعلم البرمجة والإلكترونيات<br>بطريقة احترافية مبهرة",
    hero_sub: "أردوينو • بايثون • C++ • مشاريع حقيقية • كورسات عملية",
    start: "ابدأ رحلتك الآن",
    card1_title: "مشاريع أردوينو", card1_desc: "+150 مشروع مع الكود والدائرة كاملة",
    card2_title: "كورسات بايثون", card2_desc: "من الصفر حتى الذكاء الاصطناعي",
    card3_title: "C / C++", card3_desc: "برمجة الأنظمة المدمجة والروبوتات",
    courses_title: "كورسات احترافية من الصفر للاحتراف",
    contact_page_title: "تواصل معنا - أردوينو ماستر برو",
    contact_main_title: "تواصل معانا بأي طريقة تحبها",
    whatsapp: "واتساب",
    whatsapp_desc: "رد فوري 24/7",
    telegram: "تليجرام",
    email: "الإيميل",
    instagram: "إنستجرام",
    youtube: "يوتيوب",
    tiktok: "تيك توك",
    projects_page_title: "المشاريع - Techno Star",
    projects_hero_title: "+200 مشروع عملي جاهز",
    projects_hero_sub: "كود + دائرة كاملة + شرح فيديو + ملفات تحميل",
    // نصوص الفلتر
    filter_all: "الكل",
    filter_arduino: "أردوينو",
    filter_python: "بايثون",
    filter_embedded: "C / C++"
    },
  en: {
    page_title: "Arduino Master Pro | Learn Arduino, Python & C++",
    home: "Home", projects: "Projects", courses: "Courses", contact: "Contact Us",
    hero_title: "Learn Programming & Electronics<br>in a Professional & Stunning Way",
    hero_sub: "Arduino • Python • C++ • Real Projects • Practical Courses",
    start: "Start Your Journey Now",
    card1_title: "Arduino Projects", card1_desc: "+150 Projects with Full Code & Circuit",
    card2_title: "Python Courses", card2_desc: "From Zero to Artificial Intelligence",
    card3_title: "C / C++", card3_desc: "Embedded Systems & Robotics Programming",
    courses_title: "Professional Courses from Zero to Pro",
    contact_page_title: "Contact Us - Arduino Master Pro",
    contact_main_title: "Contact Us Any Way You Like",
    whatsapp: "WhatsApp",
    whatsapp_desc: "Instant Reply 24/7",
    telegram: "Telegram",
    email: "Email",
    instagram: "Instagram",
    youtube: "YouTube",
    tiktok: "Tiktok",
    projects_page_title: "Projects - Techno Star",
    projects_hero_title: "+200 Ready Practical Projects",
    projects_hero_sub: "Code + Full Circuit + Video Explanation + Download Files",
    // نصوص الفلتر
    filter_all: "All",
    filter_arduino: "Arduino",
    filter_python: "Python",
    filter_embedded: "C / C++"
  }
};

function switchLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = translations[lang].page_title || document.title;

  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  localStorage.setItem('language', lang);
}

// تفعيل الأزرار + تحميل اللغة المحفوظة
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('language') || (navigator.language.startsWith('ar') ? 'ar' : 'en');
  switchLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchLanguage(btn.getAttribute('data-lang'));
    });
  });
});
