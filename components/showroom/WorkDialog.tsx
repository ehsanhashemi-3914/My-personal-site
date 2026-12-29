"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { digits } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useDict } from "@/lib/i18n/useDict";

/** The native dialog manages keyboard focus, escape and focus restoration. */
export function WorkDialog() {
  const { d, locale } = useDict();
  const work = useStore((s) => s.openWork);
  const setOpenWork = useStore((s) => s.setOpenWork);
  const setInquiry = useStore((s) => s.setInquiry);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (work && ref.current && !ref.current.open) {
      ref.current.showModal();
      ref.current.scrollTop = 0;
    }
  }, [work]);

  const close = () => ref.current?.close();
  const description = work?.description[locale].trim() || work?.summary[locale].trim();

  return (
    <dialog
      ref={ref}
      className="work-dialog"
      aria-labelledby="work-dialog-title"
      onClose={() => setOpenWork(null)}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      {work && (
        <div>
          <div className="dialog-head sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <h2 id="work-dialog-title" className="!text-xl">{work.title[locale]}</h2>
            <button type="button" onClick={close} aria-label={d.works.close} className="close-dialog">
              <Icon name="close" />
            </button>
          </div>
          <div className="dialog-body">
            <div className="dialog-overview">
              {work.thumbnail && (
                <span className="work-image aspect-[3/2]">
                  <Image src={work.thumbnail} alt={work.title[locale]} fill
                    sizes="(max-width: 760px) 90vw, 680px" className="object-contain" />
                </span>
              )}
              <div className="flex flex-col gap-4">
                {work.price[locale] && (
                  <div className="mb-2">
                    <p className="text-base text-slate">{d.works.price}</p>
                    <p className="figure mt-1 text-2xl">{digits(work.price[locale], locale)}</p>
                  </div>
                )}
                <a href="#project-request" className="btn btn-primary"
                  onClick={() => { setInquiry({ ...work }); close(); }}>
                  {d.works.order}
                </a>
                {work.link && (
                  <a href={work.link} target="_blank" rel="noopener noreferrer" className="btn btn-plain">
                    {d.works.open}<Icon name="arrow" size={17} />
                  </a>
                )}
              </div>
            </div>
            {(description || work.tags.length > 0) && (
              <div className="dialog-description">
                {description && <p>{description}</p>}
                {work.tags.length > 0 && (
                  <ul>{work.tags.map(t => <li key={t}><bdi>{t}</bdi></li>)}</ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
