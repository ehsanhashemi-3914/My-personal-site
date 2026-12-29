"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDict, pick } from "@/lib/i18n/useDict";
import { useStore } from "@/lib/store";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { socials } from "@/content/socials";
import { profile } from "@/content/profile";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(5000),
  /** Honeypot — hidden from people, irresistible to bots. */
  company: z.string().max(0).optional(),
});
type FormValues = z.infer<typeof schema>;

type Status = "idle" | "sent" | "error" | "unconfigured" | "rate_limited";

export function Contact() {
  const { d, locale } = useDict();
  const inquiry = useStore((s) => s.inquiry);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      const email = document.getElementById("contact-email");
      if (email) window.getSelection()?.selectAllChildren(email);
    }
  }
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  // Arriving from "Request a similar project": start the message for them.
  useEffect(() => {
    if (!inquiry) return;
    setValue("message", d.contact.inquiry(pick(inquiry.title, locale).trim()));
    setStatus("idle");
    document.getElementById("name")?.focus({ preventScroll: true });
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
    <section id="contact" className="section">
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <div className="contact-profile">
            <Image src={profile.portrait} alt={profile.name[locale]} width={92} height={92} />
            <div>
              <strong>{profile.name[locale]}</strong>
              <p>{profile.role[locale]}</p>
            </div>
          </div>
          <h2 className="contact-title">{d.contact.title}</h2>
          <p className="lead">{d.contact.lead}</p>

          <ul className="contact-list">
            {socials.map((s) => (
              <li key={s.id}>
                {s.id === "email" && (
                  <button type="button" className="copy-email" title={d.contact.copy} onClick={copyEmail}>
                    <Icon name={copied ? "check" : "copy"} size={17} />
                    <span className="sr-only" aria-live="polite">{copied ? d.contact.copied : d.contact.copy}</span>
                  </button>
                )}
                <a
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center gap-3 py-2"
                >
                  <span className="text-xl">
                    <SocialIcon id={s.id} />
                  </span>
                  <span className="sr-only">{s.label}</span>
                  <bdi id={s.id === "email" ? "contact-email" : undefined} dir="ltr" className="break-all underline-offset-4 group-hover:underline">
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
              className="resume-link"
            >
              <Icon name="download" size={17} /> {d.contact.resume}
            </a>
          )}
        </div>

        <form
          id="project-request"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="contact-form space-y-5"
        >
          <div>
            <label htmlFor="name" className="mb-1.5 block font-semibold">{d.contact.name}</label>
            <input maxLength={120} id="name" autoComplete="name" className="field" {...bad("name")} {...register("name")} />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-semibold">{d.contact.email}</label>
            <input
              id="email"
              maxLength={200}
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
              rows={5}
              maxLength={5000}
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
            {isSubmitting ? d.contact.sending : d.contact.send} <Icon name="arrow" size={18} />
          </button>

          <p aria-live="polite" className="form-status font-semibold">
            {status === "sent" && <span className="sent">{d.contact.sent}</span>}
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
