import type { Locale } from "@/lib/store";

/**
 * Central UI copy. Section list-data (works, skills, journey milestones)
 * lives in /content — this holds headings, labels and prose.
 * `en` is the source of truth; `fa` is type-checked to match its shape.
 */
const en = {
  nav: {
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    links: {
      hero: "Home",
      works: "Work",
      about: "About",
      skills: "Skills",
      journey: "Experience",
      contact: "Contact",
    },
  },
  hero: {
    title: "Complete websites, from database to interface",
    lead: "I design and build the whole product myself: the server that runs it and the pages your customers use.",
    ctaWork: "See work and prices",
    ctaContact: "Start a project",
    note: "Available for work. I reply within 24 hours.",
  },
  works: {
    title: "Work samples",
    lead: "Every sample is live. Open one to read what it includes and what a similar site costs.",
    details: "Details",
    close: "Close",
    price: "Price of a similar site",
    open: "Visit the site",
    order: "Request a similar site",
  },
  about: {
    title: "One developer for the whole job",
    body: "I work on both sides of a website: how it looks and how it runs. You explain the project once, to the person who will design it, build it and put it online.",
    body2: "I work with AI coding agents, so an idea becomes a live product you can click through quickly: landing pages, admin panels and real-time apps.",
  },
  skills: {
    title: "What a site is built from",
    lead: "Four layers, from what visitors see down to what keeps the site running.",
  },
  journey: {
    title: "Experience",
  },
  contact: {
    title: "Tell me about your project",
    lead: "Write what you need and, if you know it, your budget and deadline. I read every message myself.",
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
    inquiry: (title: string) => `Hello, I'd like a site similar to “${title}”.\n\n`,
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
    close: "بستن",
    skip: "رفتن به محتوا",
    links: {
      hero: "خانه",
      works: "نمونه‌کارها",
      about: "درباره من",
      skills: "مهارت‌ها",
      journey: "سابقه",
      contact: "تماس",
    },
  },
  hero: {
    title: "وب‌سایت کامل، از پایگاه‌داده تا رابط کاربری",
    lead: "کل کار را خودم طراحی و پیاده‌سازی می‌کنم؛ هم سروری که سایت را اجرا می‌کند، هم صفحه‌هایی که مشتری شما می‌بیند.",
    ctaWork: "نمونه‌کارها و قیمت‌ها",
    ctaContact: "شروع پروژه",
    note: "آماده‌ی همکاری‌ام و کمتر از ۲۴ ساعت پاسخ می‌دهم.",
  },
  works: {
    title: "نمونه‌کارها",
    lead: "همه‌ی نمونه‌ها آنلاین‌اند. هرکدام را باز کنید تا امکانات آن و هزینه‌ی ساخت سایتی مشابه را ببینید.",
    details: "جزئیات",
    close: "بستن",
    price: "هزینه‌ی سایت مشابه",
    open: "دیدن سایت",
    order: "سفارش سایت مشابه",
  },
  about: {
    title: "یک توسعه‌دهنده برای کل کار",
    body: "روی هر دو سمت سایت کار می‌کنم: ظاهرش و آنچه پشت آن اجرا می‌شود. پروژه را یک بار توضیح می‌دهید، به همان کسی که آن را طراحی می‌کند، می‌سازد و آنلاین می‌کند.",
    body2: "با دستیارهای کدنویسی هوش مصنوعی کار می‌کنم تا ایده سریع به محصولی آنلاین و قابل‌کلیک برسد: صفحه‌ی فرود، پنل مدیریت و اپلیکیشن‌های لحظه‌ای.",
  },
  skills: {
    title: "سایت از چه ساخته می‌شود",
    lead: "چهار لایه، از آنچه بازدیدکننده می‌بیند تا آنچه سایت را سرپا نگه می‌دارد.",
  },
  journey: {
    title: "سابقه",
  },
  contact: {
    title: "از پروژه‌تان بگویید",
    lead: "بنویسید چه نیاز دارید و اگر می‌دانید، بودجه و زمان تحویل را هم بگویید. همه‌ی پیام‌ها را خودم می‌خوانم.",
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
    inquiry: (title: string) => `سلام، سایتی شبیه «${title}» می‌خواهم.\n\n`,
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
