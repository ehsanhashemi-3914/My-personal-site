"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { workCategories, type Work, type WorkCategory } from "@/content/works";

type SaveState = "idle" | "saving" | "saved" | "error";

const EMPTY: Work = {
  slug: "",
  title: { en: "", fa: "" },
  year: "",
  summary: { en: "", fa: "" },
  description: { en: "", fa: "" },
  price: { en: "", fa: "" },
  tags: [],
  accent: ["#0b6268", "#172124"],
};

const field = "field text-base";
const label = "block text-base font-semibold";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminEditor({ initialWorks }: { initialWorks: Work[] }) {
  const [works, setWorks] = useState<Work[]>(initialWorks);
  const [selected, setSelected] = useState(0);
  const [state, setState] = useState<SaveState>("idle");
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const current: Work | undefined = works[selected];

  // Warn before closing the tab with unsaved edits.
  const saved = useRef(JSON.stringify(initialWorks));
  useEffect(() => {
    const onLeave = (e: BeforeUnloadEvent) => {
      if (JSON.stringify(works) !== saved.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [works]);

  const patch = useCallback(
    (changes: Partial<Work>) => {
      setWorks((list) =>
        list.map((w, i) => (i === selected ? { ...w, ...changes } : w)),
      );
      setState("idle");
    },
    [selected],
  );

  const addWork = () => {
    setWorks((list) => [...list, { ...EMPTY, slug: `sample-${list.length + 1}` }]);
    setSelected(works.length);
    setState("idle");
  };

  const removeWork = (index: number) => {
    const name = works[index]?.title.fa || works[index]?.slug || "";
    if (!confirm(`حذف «${name}»؟ این کار برگشت‌پذیر نیست.`)) return;
    setWorks((list) => list.filter((_, i) => i !== index));
    setSelected((s) => Math.max(0, s > index ? s - 1 : s === index ? 0 : s));
    setState("idle");
  };

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= works.length) return;
    setWorks((list) => {
      const next = [...list];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setSelected(target);
    setState("idle");
  };

  const save = async () => {
    setState("saving");
    setMessage("");
    try {
      const res = await fetch("/api/admin/works", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(works),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        saved.current = JSON.stringify(works);
        setState("saved");
        setMessage(`ذخیره شد — ${body.count} نمونه‌کار`);
        return;
      }
      setState("error");
      if (body.error === "duplicate_slug") {
        setMessage(`شناسه‌ی تکراری: ${body.slug}`);
      } else if (body.issues?.length) {
        const issue = body.issues[0];
        setMessage(`${issue.path?.join(".") ?? ""} — ${issue.message}`);
      } else {
        setMessage("ذخیره ناموفق بود.");
      }
    } catch {
      setState("error");
      setMessage("ارتباط با سرور برقرار نشد.");
    }
  };

  const upload = async (file: File) => {
    if (!current) return;
    const slug = current.slug || slugify(current.title.en || current.title.fa);
    if (!slug) {
      setState("error");
      setMessage("اول یک شناسه (slug) بگذارید.");
      return;
    }
    setState("saving");
    setMessage("در حال آپلود تصویر…");

    const form = new FormData();
    form.append("file", file);
    form.append("slug", slug);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        // Cache-bust so a replaced image shows immediately.
        patch({ thumbnail: `${body.path}?v=${Date.now()}` });
        setState("idle");
        setMessage("تصویر آپلود شد — یادتان نرود ذخیره کنید.");
      } else {
        setState("error");
        const reasons: Record<string, string> = {
          too_large: "حجم تصویر بیش از ۶ مگابایت است.",
          bad_type: "فقط JPG، PNG، WebP یا AVIF.",
          bad_slug: "شناسه‌ی نامعتبر.",
        };
        setMessage(reasons[body.error] ?? "آپلود ناموفق بود.");
      }
    } catch {
      setState("error");
      setMessage("آپلود ناموفق بود.");
    }
  };

  return (
    <div className="wrap py-8">
      <header className="sticky top-0 z-10 -mx-2 flex flex-wrap items-center justify-between gap-4 bg-wall px-2 py-4">
        <div>
          <h1 className="!text-2xl">مدیریت نمونه‌کارها</h1>
          <p className="mt-1 text-base text-slate">
            فقط روی کامپیوتر خودتان اجرا می‌شود. تغییرات در{" "}
            <code dir="ltr">content/works.json</code> ذخیره
            می‌شود.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {message && (
            <span
              className={
                state === "error"
                  ? "font-semibold text-danger"
                  : "font-semibold text-firoozeh"
              }
            >
              {message}
            </span>
          )}
          <button
            onClick={save}
            disabled={state === "saving"}
            className="btn btn-primary"
          >
            {state === "saving" ? "در حال ذخیره…" : "ذخیره"}
          </button>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* list */}
        <aside className="space-y-2">
          {works.map((w, i) => (
            <div
              key={`${w.slug}-${i}`}
              className={`flex items-center gap-1 rounded-md border px-2 py-1 transition-colors ${
                i === selected
                  ? "border-firoozeh bg-wall-lit"
                  : "border-wall-shade"
              }`}
            >
              <button
                onClick={() => setSelected(i)}
                className="flex-1 truncate px-1 py-1.5 text-start text-base"
              >
                {w.title.fa || w.slug || "بدون عنوان"}
              </button>
              <button
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label="بالا"
                className="min-h-9 px-2 text-slate hover:text-graphite disabled:opacity-25"
              >
                ↑
              </button>
              <button
                onClick={() => move(i, 1)}
                disabled={i === works.length - 1}
                aria-label="پایین"
                className="min-h-9 px-2 text-slate hover:text-graphite disabled:opacity-25"
              >
                ↓
              </button>
              <button
                onClick={() => removeWork(i)}
                aria-label="حذف"
                className="min-h-9 px-2 text-slate hover:text-danger"
              >
                ✕
              </button>
            </div>
          ))}

          <button
            onClick={addWork}
            className="btn btn-plain !mt-4 w-full"
          >
            نمونه‌کار جدید
          </button>
        </aside>

        {/* form */}
        {current ? (
          <section className="stone space-y-6 p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="slug">
                  شناسه (انگلیسی، بدون فاصله)
                </label>
                <input
                  id="slug"
                  dir="ltr"
                  className={`${field} mt-2`}
                  value={current.slug}
                  onChange={(e) => patch({ slug: slugify(e.target.value) })}
                />
              </div>
              <div>
                <label className={label} htmlFor="year">
                  سال
                </label>
                <input
                  id="year"
                  className={`${field} mt-2`}
                  value={current.year}
                  onChange={(e) => patch({ year: e.target.value })}
                />
              </div>
            </div>

            <label className={label}>
              دسته‌بندی
              <select className={`${field} mt-2`} value={current.category ?? "web"}
                onChange={event => patch({ category: event.target.value as WorkCategory })}>
                {workCategories.map(id => <option key={id} value={id}>
                  {{ web: "سایت", game: "بازی", video: "تدوین ویدیو", development: "در حال ساخت" }[id]}
                </option>)}
              </select>
            </label>
            <Pair
              label="عنوان"
              value={current.title}
              onChange={(title) => patch({ title })}
            />
            <Pair
              label="توضیح کوتاه (روی کارت)"
              value={current.summary}
              onChange={(summary) => patch({ summary })}
              multiline
            />
            <Pair
              label="توضیح کامل (در جزئیات)"
              value={current.description}
              onChange={(description) => patch({ description })}
              multiline
              rows={4}
            />
            <Pair
              label="قیمت"
              value={current.price}
              onChange={(price) => patch({ price })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="tags">
                  برچسب‌ها (با ویرگول جدا کنید)
                </label>
                <TagsInput
                  key={selected}
                  value={current.tags}
                  onChange={(tags) => patch({ tags })}
                />
              </div>
              <div>
                <label className={label} htmlFor="link">
                  لینک (اختیاری)
                </label>
                <input
                  id="link"
                  dir="ltr"
                  placeholder="https://…"
                  className={`${field} mt-2`}
                  value={current.link ?? ""}
                  onChange={(e) => patch({ link: e.target.value })}
                />
              </div>
            </div>

            {/* thumbnail */}
            <div>
              <span className={label}>تصویر</span>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <div className="relative h-24 w-40 shrink-0 overflow-hidden rounded border border-wall-shade">
                  {current.thumbnail ? (
                    <Image
                      src={current.thumbnail}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div
                      className="absolute inset-0 opacity-50"
                      style={{
                        background: `linear-gradient(130deg, ${current.accent[0]}, ${current.accent[1]})`,
                      }}
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) upload(f);
                      e.target.value = "";
                    }}
                  />
                  <button
                    onClick={() => fileInput.current?.click()}
                    className="btn btn-plain"
                  >
                    انتخاب تصویر
                  </button>
                  {current.thumbnail && (
                    <button
                      onClick={() => patch({ thumbnail: undefined })}
                      className="text-link min-h-11 px-2 text-danger"
                    >
                      حذف تصویر
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* accent colours, used when no image exists */}
            <div>
              <span className={label}>رنگ پس‌زمینه (وقتی تصویر نیست)</span>
              <div className="mt-2 flex items-center gap-3">
                {[0, 1].map((i) => (
                  <input
                    key={i}
                    type="color"
                    aria-label={`رنگ ${i + 1}`}
                    value={current.accent[i]}
                    onChange={(e) => {
                      const accent: [string, string] = [...current.accent];
                      accent[i] = e.target.value;
                      patch({ accent });
                    }}
                    className="h-9 w-16 cursor-pointer rounded border border-wall-shade bg-transparent"
                  />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="stone p-12 text-center text-slate">
            هنوز نمونه‌کاری نیست. با دکمه‌ی «نمونه‌کار جدید» شروع کنید.
          </section>
        )}
      </div>
    </div>
  );
}

/**
 * Comma-separated tags. The raw text lives here: rebuilding it from the parsed
 * list on every keystroke would delete each comma the moment it was typed.
 */
function TagsInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (tags: string[]) => void;
}) {
  const [text, setText] = useState(value.join(", "));
  return (
    <input
      id="tags"
      className={`${field} mt-2`}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        // Persian keyboards type "،" rather than ",".
        onChange(e.target.value.split(/[,،]/).map((t) => t.trim()).filter(Boolean));
      }}
    />
  );
}

/** Two inputs — English and Persian — for one localised field. */
function Pair({
  label: title,
  value,
  onChange,
  multiline,
  rows = 2,
}: {
  label: string;
  value: { en: string; fa: string };
  onChange: (v: { en: string; fa: string }) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div>
      <span className={label}>{title}</span>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <div>
          <Tag
            dir="rtl"
            rows={multiline ? rows : undefined}
            placeholder="فارسی"
            className={`${field} resize-y`}
            value={value.fa}
            onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
              onChange({ ...value, fa: e.target.value })
            }
          />
        </div>
        <div>
          <Tag
            dir="ltr"
            rows={multiline ? rows : undefined}
            placeholder="English"
            className={`${field} resize-y`}
            value={value.en}
            onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
              onChange({ ...value, en: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  );
}
