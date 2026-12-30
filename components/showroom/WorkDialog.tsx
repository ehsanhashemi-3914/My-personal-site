"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { digits } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useDict } from "@/lib/i18n/useDict";

import type { Work } from "@/content/works";

function ProjectMedia({ work }: { work: Work }) {
  const { d, locale } = useDict();
  const [selected, setSelected] = useState(0);
  const slides = [
    { src: work.poster ?? work.thumbnail, alt: work.video
      ? (work.category === "game" ? d.works.trailer : d.works.play)
      : d.works.media },
    ...(work.gallery ?? []).map(image => ({ src: image.src, alt: image.alt[locale] })),
  ];
  const slide = slides[selected];
  return (
    <div className="project-media">
      {selected === 0 && work.video ? (
        <video className="project-player" playsInline controls preload="none" dir="ltr"
          src={work.video} poster={work.poster ?? work.thumbnail} aria-label={work.title[locale]}>
          {work.slug === "create" && <track kind="captions" src="/works/media/create.vtt" srcLang="en" label="English" />}
        </video>
      ) : slide.src && (
        <span className="work-image project-slide">
          <Image src={slide.src} alt={selected ? slide.alt : work.title[locale]}
            fill sizes="(max-width: 760px) 90vw, 680px" className="object-contain" />
        </span>
      )}
      {slides.length > 1 && (
        <div className="preview-strip" role="group" aria-label={d.works.media}>
          {slides.map(({src, alt}, i) => src && (
            <button type="button" key={src} aria-label={alt} title={alt}
              aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <Image src={src} fill alt="" sizes="96px" />
              {i === 0 && work.video && <Icon name="play" size={18} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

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
              {(work.thumbnail || work.video) && <ProjectMedia key={work.slug} work={work} />}
              <div className="flex flex-col gap-4">
                {work.category && work.category !== "web" && (
                  <div>
                    <p className="project-category">{d.works.filters[work.category]}</p>
                    <p className="mt-2">{work.summary[locale]}</p>
                  </div>
                )}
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
