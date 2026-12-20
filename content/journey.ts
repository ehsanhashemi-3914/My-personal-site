export interface Milestone {
  year: string;
  title: { en: string; fa: string };
  body: { en: string; fa: string };
}

/** TODO replace with the real career timeline. */
export const journey: Milestone[] = [
  {
    year: "2018",
    title: { en: "First lines of code", fa: "اولین خط‌های کد" },
    body: {
      en: "Started with HTML and CSS, and built the first pages by hand.",
      fa: "با HTML و CSS شروع کردم و اولین صفحه‌ها را دستی ساختم.",
    },
  },
  {
    year: "2020",
    title: { en: "React and TypeScript", fa: "React و TypeScript" },
    body: {
      en: "Moved to component-based work and shipped real products with it.",
      fa: "به ساخت مؤلفه‌محور رسیدم و محصولات واقعی با آن منتشر کردم.",
    },
  },
  {
    year: "2022",
    title: { en: "3D in the browser", fa: "سه‌بعدی در مرورگر" },
    body: {
      en: "Added WebGL, Three.js and GSAP for products that need more than flat pages.",
      fa: "WebGL، Three.js و GSAP را برای محصولاتی که به بیش از صفحه‌ی تخت نیاز دارند یاد گرفتم.",
    },
  },
  {
    year: "2024",
    title: { en: "Full products, end to end", fa: "محصول کامل، از ابتدا تا انتها" },
    body: {
      en: "Design, interface, server and database, delivered by one person.",
      fa: "طراحی، رابط کاربری، سرور و پایگاه‌داده را یک نفر تحویل می‌دهد.",
    },
  },
];
