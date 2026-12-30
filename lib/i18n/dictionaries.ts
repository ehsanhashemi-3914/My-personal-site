import type { Locale } from "@/lib/store";

/**
 * Central UI copy. Section list-data (works, skills, journey milestones)
 * lives in /content — this holds headings, labels and prose.
 * `en` is the source of truth; `fa` is type-checked to match its shape.
 */
const en = {
  nav: {
    menu: "Menu",
    light: "Switch to light mode",
    dark: "Switch to dark mode",
    close: "Close",
    skip: "Skip to content",
    links: {
      hero: "Home",
      works: "Work",
      about: "About",
      skills: "Process",
      journey: "Experience",
      contact: "Contact",
    },
  },
  hero: {
    profession: "Building with",
    role: "vibe coding",
    lead: "I use AI to build games, apps, websites and custom tools at a fair price. Try my work and judge the quality for yourself.",
    ctaWork: "View my work",
    ctaContact: "Start a project",
    note: "Available for work",
  },
  works: {
    title: "Selected work",
    filters: { all: "All", web: "Websites", game: "Games", video: "Video edits", development: "In development" },
    trailer: "Game trailer",
    play: "Play video",
    media: "Project preview",
    gallery: "3D gallery",
    no3d: "3D is unavailable. You can still browse all projects below.",
    expand: "View all projects",
    collapse: "Show fewer projects",
    lead: "Explore live websites, game trailers, video edits and work in progress.",
    details: "Details",
    close: "Close",
    price: "Price of a similar project",
    open: "Try the demo",
    order: "Request a similar project",
  },
  about: {
    title: "How I use AI",
    body: "I’m Ehsan, a vibe coder based in Mashhad. I love turning ideas into things you can try, from a browser game to an app for your team or a tool that takes a repetitive task off your hands.",
    body2: "I explain the idea to AI tools, test what they build and refine it with your feedback. We start with the features that matter most to you so the project fits your budget.",
  },
  skills: {
    title: "How we’ll work together",
    lead: "Four steps from our first conversation to the finished project.",
  },
  journey: {
    title: "Experience",
  },
  contact: {
    title: "Let’s talk about your project.",
    copy: "Copy email",
    copied: "Email copied",
    lead: "Tell me what you’d like to make, who it’s for and what budget you have in mind. I’ll reply within 24 hours.",
    name: "Your name",
    email: "Email address",
    message: "Your project",
    send: "Send message",
    resume: "Download résumé",
    sending: "Sending…",
    sent: "Message sent. I'll reply within 24 hours.",
    failed: "The message wasn't sent. Try again, or email me directly.",
    tooMany: "You've sent several messages in a short time. Try again in an hour.",
    unconfigured: "The form isn't connected yet. Email me at",
    inquiry: (title: string) => `Hello, I'd like a project similar to “${title}”.\n\n`,
    errors: {
      name: "Enter your name (at least 2 letters).",
      email: "Enter a valid email address, like name@example.com.",
      message: "Write at least 10 characters about the project.",
    },
  },
  footer: {
    rights: "All rights reserved.",
    top: "Back to top",
  },
};

const fa: typeof en = {
  nav: {
    menu: "منو",
    light: "حالت روشن",
    dark: "حالت تاریک",
    close: "بستن",
    skip: "رفتن به محتوا",
    links: {
      hero: "خانه",
      works: "نمونه‌کارها",
      about: "درباره من",
      skills: "روش کار",
      journey: "مسیر من",
      contact: "ارتباط",
    },
  },
  hero: {
    profession: "از ایده تا اجرا با",
    role: "وایب‌کدینگ",
    lead: "با کمک هوش مصنوعی بازی، اپلیکیشن، سایت و ابزارهای سفارشی می‌سازم. هدفم کیفیت بالا با قیمت مناسب است. نمونه‌کارها را خودتان امتحان کنید.",
    ctaWork: "دیدن نمونه‌کارها",
    ctaContact: "شروع همکاری",
    note: "آماده برای همکاری",
  },
  works: {
    title: "نمونه‌کارها",
    filters: { all: "همه", web: "سایت‌ها", game: "بازی‌ها", video: "تدوین ویدیو", development: "در حال ساخت" },
    trailer: "تریلر بازی",
    play: "پخش ویدیو",
    media: "پیش‌نمایش پروژه",
    gallery: "گالری سه‌بعدی",
    no3d: "نمای سه‌بعدی در دسترس نیست. همه‌ی پروژه‌ها را در ادامه ببینید.",
    expand: "همه‌ی نمونه‌کارها",
    collapse: "نمایش کمتر",
    lead: "سایت‌ها را امتحان کنید، تریلر بازی‌ها را ببینید و با پروژه‌های در حال ساخت آشنا شوید.",
    details: "جزئیات",
    close: "بستن",
    price: "هزینه‌ی پروژه‌ی مشابه",
    open: "مشاهده‌ی نمونه",
    order: "سفارش پروژه‌ی مشابه",
  },
  about: {
    title: "وایب‌کدینگ به زبان ساده",
    body: "من احسانم، وایب‌کودر ساکن مشهد. دوست دارم ایده‌ها را به چیزی تبدیل کنم که بشود امتحانش کرد. گاهی یک بازی کوچک است، گاهی اپلیکیشنی برای یک تیم و گاهی ابزاری که کار تکراری هر روزتان را انجام می‌دهد.",
    body2: "ایده را با جزئیات برای هوش مصنوعی توضیح می‌دهم، نتیجه را امتحان می‌کنم و با بازخورد شما بهترش می‌کنم. با تمرکز روی امکاناتی که واقعاً لازم دارید، هزینه‌ی پروژه را متناسب با بودجه‌ی شما نگه می‌داریم.",
  },
  skills: {
    title: "چطور با هم کار می‌کنیم؟",
    lead: "از اولین گفت‌وگو تا تحویل پروژه، در چهار مرحله کنار هم پیش می‌رویم.",
  },
  journey: {
    title: "مسیر من",
  },
  contact: {
    title: "از پروژه‌تان بگویید",
    copy: "کپی ایمیل",
    copied: "ایمیل کپی شد",
    lead: "دوست دارید چه چیزی بسازیم؟ از ایده‌تان، کسی که قرار است از آن استفاده کند و بودجه‌تان بنویسید. تا ۲۴ ساعت جواب می‌دهم.",
    name: "نام شما",
    email: "آدرس ایمیل",
    message: "پروژه‌ی شما",
    send: "ارسال پیام",
    resume: "دانلود رزومه",
    sending: "در حال ارسال…",
    sent: "پیام ارسال شد. کمتر از ۲۴ ساعت پاسخ می‌دهم.",
    failed: "پیام ارسال نشد. دوباره تلاش کنید یا مستقیم ایمیل بزنید.",
    tooMany: "در زمان کوتاهی چند پیام فرستاده‌اید. یک ساعت دیگر دوباره تلاش کنید.",
    unconfigured: "فرم هنوز وصل نشده است. به این آدرس ایمیل بزنید:",
    inquiry: (title: string) => `سلام، پروژه‌ای شبیه «${title}» می‌خواهم.\n\n`,
    errors: {
      name: "نام خود را وارد کنید (حداقل ۲ حرف).",
      email: "یک ایمیل معتبر وارد کنید، مثل name@example.com",
      message: "حداقل ۱۰ حرف درباره‌ی پروژه بنویسید.",
    },
  },
  footer: {
    rights: "همه‌ی حقوق محفوظ است.",
    top: "بازگشت به بالا",
  },
};

export const dictionaries: Record<Locale, typeof en> = { en, fa };
export type Dictionary = typeof en;
