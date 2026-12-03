const I18N = {
  ar: {
    heroTitle: "نظام IDEALasta المتكامل للملابس (GitHub Pages + Firebase)",
    heroSub: "البداية من الصفر على GitHub: البنية الجاهزة للهوية البصرية، الثيم المزدوج، والتعريب الفوري قبل إضافة تطبيق الزبائن ولوحة الإدارة.",
    langBtn: "English",
    themeDark: "الوضع النهاري",
    themeLight: "الوضع الليلي",
    step1Title: "1. الاستضافة على GitHub Pages",
    step1Desc: "رفع محتوى المجلد مباشرة إلى مستودع GitHub وتفعيل GitHub Pages من فرع main.",
    step2Title: "2. ربط Firebase الموحّد",
    step2Desc: "إضافة مفاتيح مشروعك في js/firebase-config.js لتفعيل المصادقة، Firestore، وStorage.",
    step3Title: "3. الخطوات التالية الكاملة",
    step3Items: [
      "واجهة الزبائن (الحساب، الرئيسية، التفاصيل، الاستكشاف، الملف الشخصي، النقاط، والدفع عبر ShamCash)",
      "لوحة الإدارة (إدارة الطلبات، المنتجات باللغتين، نسبة الدفعة الأولى، ونظام نقاط الولاء)"
    ],
    badgeText: "الخطوة 1 جاهزة للرفع على GitHub"
  },
  en: {
    heroTitle: "IDEALasta Clothing E-Commerce System (GitHub Pages + Firebase)",
    heroSub: "Starting from scratch on GitHub: brand identity, dual themes, and instant RTL/LTR localization ready before adding Customer & Admin apps.",
    langBtn: "العربية",
    themeDark: "Light Mode",
    themeLight: "Dark Mode",
    step1Title: "1. GitHub Pages Hosting",
    step1Desc: "Upload this repository folder to GitHub and enable GitHub Pages from the main branch.",
    step2Title: "2. Unified Firebase Backend",
    step2Desc: "Paste your Firebase project keys into js/firebase-config.js for Auth, Firestore, and Storage.",
    step3Title: "3. Upcoming Full Modules",
    step3Items: [
      "Customer App (Auth, Home, Details, Explore, Profile, Loyalty Points & ShamCash Checkout)",
      "Admin App (Orders, Bilingual Products, Down Payment %, and Loyalty Rules)"
    ],
    badgeText: "Step 1 Ready for GitHub Upload"
  }
};

function getInitialLang() {
  return localStorage.getItem("idealasta_lang") || "ar";
}

function getInitialTheme() {
  return localStorage.getItem("idealasta_theme") || "dark";
}

export function applyPreferences() {
  const lang = getInitialLang();
  const theme = getInitialTheme();
  const dict = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.setAttribute("data-theme", theme);

  document.getElementById("hero-title").textContent = dict.heroTitle;
  document.getElementById("hero-sub").textContent = dict.heroSub;
  document.getElementById("btn-lang").textContent = dict.langBtn;
  document.getElementById("btn-theme").textContent = theme === "dark" ? dict.themeDark : dict.themeLight;

  document.getElementById("s1-title").textContent = dict.step1Title;
  document.getElementById("s1-desc").textContent = dict.step1Desc;
  document.getElementById("s2-title").textContent = dict.step2Title;
  document.getElementById("s2-desc").textContent = dict.step2Desc;
  document.getElementById("s3-title").textContent = dict.step3Title;
  document.getElementById("status-badge").textContent = dict.badgeText;

  const listEl = document.getElementById("s3-list");
  listEl.innerHTML = "";
  dict.step3Items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listEl.appendChild(li);
  });
}

export function toggleLanguage() {
  const next = getInitialLang() === "ar" ? "en" : "ar";
  localStorage.setItem("idealasta_lang", next);
  applyPreferences();
}

export function toggleTheme() {
  const next = getInitialTheme() === "dark" ? "light" : "dark";
  localStorage.setItem("idealasta_theme", next);
  applyPreferences();
}

window.addEventListener("DOMContentLoaded", () => {
  applyPreferences();
  document.getElementById("btn-lang").addEventListener("click", toggleLanguage);
  document.getElementById("btn-theme").addEventListener("click", toggleTheme);
});
