"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDict, pick } from "@/lib/i18n/useDict";
import { useStore } from "@/lib/store";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { socials } from "@/content/socials";
import { profile } from "@/content/profile";

const schema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  message: z.string().trim().min(10),
  /** Honeypot — hidden from people, irresistible to bots. */
  company: z.string().max(0).optional(),
});
type FormValues = z.infer<typeof schema>;

type Status = "idle" | "sent" | "error" | "unconfigured" | "rate_limited";

export function Contact() {
  const { d, locale } = useDict();
  const inquiry = useStore((s) => s.inquiry);
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  // Arriving from "Request a similar site": start the message for them.
  useEffect(() => {
    if (!inquiry) return;
    setValue("message", d.contact.inquiry(pick(inquiry.title, locale).trim()));
    setStatus("idle");
    setFocus("name");
    // Only when a sample is chosen; switching language must not erase a draft.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inquiry]);

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.ok) {
        reset();
        setStatus("sent");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 503) setStatus("unconfigured");
      else if (res.status === 429) setStatus("rate_limited");
      else {
        console.error("Contact form failed:", body.error ?? res.status);
        setStatus("error");
      }
    } catch (error) {
      console.error("Contact form request failed:", error);
      setStatus("error");
    }
  };

  const bad = (id: "name" | "email" | "message") => ({
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });
  const errorText = (id: "name" | "email" | "message") =>
    errors[id] && (
      <p id={`${id}-error`} className="mt-1.5 text-base text-danger">
        {d.contact.errors[id]}
      </p>
    );

  return (
    <section id="contact" className="section bg-deep text-[#dbe6e5]">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-24">
        <div className="on-deep">
          <h2 className="text-white">{d.contact.title}</h2>
          <p className="mt-4 max-w-md text-lg text-[#b9cac9]">{d.contact.lead}</p>

          <ul className="mt-10 max-w-md">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center gap-4 border-t border-white/15 py-2"
                >
                  <span className="text-xl text-firoozeh-pale">
                    <SocialIcon id={s.id} />
                  </span>
                  <span className="sr-only">{s.label}</span>
                  <bdi dir="ltr" className="break-all underline-offset-4 group-hover:underline">
                    {s.handle}
                  </bdi>
                </a>
              </li>
            ))}
          </ul>

          {profile.resumeUrl && (
            <a
              href={pick(profile.resumeUrl, locale)}
              download={
                locale === "fa"
                  ? "رزومه-سید-احسان-هاشمی.pdf"
                  : "Seyed-Ehsan-Hashemi-Resume.pdf"
              }
              className="btn btn-plain mt-8"
            >
              {d.contact.resume}
            </a>
          )}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="stone space-y-5 p-6 text-graphite sm:p-9"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block font-semibold">{d.contact.name}</label>
            <input id="name" autoComplete="name" className="field" {...bad("name")} {...register("name")} />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-semibold">{d.contact.email}</label>
            <input
              id="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              className="field"
              {...bad("email")}
              {...register("email")}
            />
            {errorText("email")}
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block font-semibold">{d.contact.message}</label>
            <textarea
              id="message"
              rows={6}
              className="field resize-y"
              {...bad("message")}
              {...register("message")}
            />
            {errorText("message")}
          </div>

          {/* Honeypot — invisible, skipped by keyboard and screen readers. */}
          <div className="sr-only" aria-hidden>
            <input {...register("company")} type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
            {isSubmitting ? d.contact.sending : d.contact.send}
          </button>

          <p aria-live="polite" className="min-h-7 font-semibold">
            {status === "sent" && <span className="text-firoozeh">{d.contact.sent}</span>}
            {status === "error" && <span className="text-danger">{d.contact.failed}</span>}
            {status === "rate_limited" && <span className="text-danger">{d.contact.tooMany}</span>}
            {status === "unconfigured" && (
              <span className="text-danger">
                {d.contact.unconfigured}{" "}
                <a href={`mailto:${profile.email}`} dir="ltr" className="text-link">
                  {profile.email}
                </a>
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
