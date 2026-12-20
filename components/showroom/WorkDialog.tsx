"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { useDict, pick } from "@/lib/i18n/useDict";

/**
 * Detail view. A native <dialog> already traps focus, closes on Escape and
 * returns focus to the button that opened it, so none of that is written here.
 */
export function WorkDialog() {
  const { d, locale } = useDict();
  const work = useStore((s) => s.openWork);
  const setOpenWork = useStore((s) => s.setOpenWork);
  const setInquiry = useStore((s) => s.setInquiry);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (work && !ref.current?.open) ref.current?.showModal();
  }, [work]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="work-dialog"
      aria-labelledby="work-dialog-title"
      onClose={() => setOpenWork(null)}
      // The backdrop belongs to the dialog element itself; its content does not.
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      {work && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#fafbfb] px-5 py-3 shadow-[0_1px_0_#c5cdcc] sm:px-8">
            <h2 id="work-dialog-title" className="!text-xl">{pick(work.title, locale)}</h2>
            <button type="button" onClick={close} className="text-link min-h-11 px-2 font-semibold">
              {d.works.close}
            </button>
          </div>

          {work.thumbnail && (
            <div className="px-5 pt-5 sm:px-8 sm:pt-8">
              <span className="slab aspect-[3/2]">
                <Image
                  src={work.thumbnail}
                  alt={pick(work.title, locale)}
                  fill
                  sizes="(max-width: 1024px) 92vw, 960px"
                  className="object-cover"
                />
              </span>
            </div>
          )}

          <div className="grid gap-8 px-5 py-8 sm:px-8 md:grid-cols-[1fr_17rem] md:gap-12">
            <div>
              <p className="max-w-[38rem] whitespace-pre-line">{pick(work.description, locale).trim() || pick(work.summary, locale)}</p>
              {work.tags.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-base text-slate">
                  {work.tags.map((t) => (
                    <li key={t}><bdi>{t}</bdi></li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <div className="mb-2">
                <p className="text-base text-slate">{d.works.price}</p>
                <p className="figure mt-1 text-2xl">{pick(work.price, locale)}</p>
              </div>
              <a
                href="#contact"
                onClick={() => {
                  setInquiry(work);
                  close();
                }}
                className="btn btn-primary"
              >
                {d.works.order}
              </a>
              {work.link && (
                <a href={work.link} target="_blank" rel="noopener noreferrer" className="btn btn-plain">
                  {d.works.open}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
