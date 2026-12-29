"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { useDict, pick } from "@/lib/i18n/useDict";
import { digits } from "@/lib/utils";
import { works, type Work } from "@/content/works";
import { Icon } from "@/components/ui/Icon";

const Showroom = dynamic(() => import("@/components/showroom/Showroom"), { ssr: false });
const displayed = works.slice(0, 5);
const previewCount = 6;

function Gallery() {
  const { d, locale, dir } = useDict();
  const [hovered, setHovered] = useState<Work | null>(null);
  const select = useStore(s => s.setOpenWork);
  const selected = hovered ?? displayed[0];
  return (
    <div className="gallery" id="gallery">
      <div className="gallery-canvas">
        <Showroom works={displayed} rtl={dir === "rtl"} onHover={setHovered}
          onSelect={select} fallback={<p className="gallery-error">{d.works.no3d}</p>} />
      </div>
      <button type="button" className="gallery-title" onClick={() => select(selected)}>
        {selected.title[locale]} <Icon name="arrow" size={16} />
      </button>
    </div>
  );
}

export function Works() {
  const { d, locale } = useDict();
  const setOpenWork = useStore(s => s.setOpenWork);
  const [expanded, setExpanded] = useState(false);
  const [gallery, setGallery] = useState(false);
  const visible = expanded ? works : works.slice(0, previewCount);

  function toggleList() {
    if (expanded) document.getElementById("works")?.scrollIntoView();
    setExpanded(!expanded);
  }

  return (
    <section id="works" className="section">
      <div className="wrap">
        <div className="works-header">
          <div>
            <h2>{d.works.title} <sup>{digits(works.length, locale)}</sup></h2>
            <p className="lead">{d.works.lead}</p>
          </div>
          {displayed.length > 0 && (
            <button type="button" aria-expanded={gallery} aria-controls={gallery ? "gallery" : undefined}
              className="btn btn-plain" onClick={() => setGallery(!gallery)}>
              <Icon name={gallery ? "close" : "box"} size={18} />
              {gallery ? d.works.close : d.works.gallery}
            </button>
          )}
        </div>

        {gallery && <Gallery />}
        <ul className="project-grid" id="projects">
          {visible.map((work) => (
            <li key={work.slug}>
              <button type="button" className="work-tile" onClick={() => setOpenWork(work)}
                aria-label={`${d.works.details} · ${work.title[locale]}`}>
                <span className="work-image" style={{ background: work.thumbnail ? undefined :
                  `linear-gradient(130deg, ${work.accent[0]}, ${work.accent[1]})` }}>
                  {work.thumbnail && <Image src={work.thumbnail} alt="" fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1020px) 46vw, 430px" />}
                </span>
                <span className="work-info">
                  <span>
                    <strong>{pick(work.title, locale)}</strong>
                    <span className="work-price">{digits(work.price[locale], locale)}</span>
                  </span>
                  <span className="work-arrow"><Icon name="arrow" size={18} /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {works.length > previewCount && (
          <button type="button" className="btn btn-plain expand-works" aria-controls="projects"
            aria-expanded={expanded} onClick={toggleList}>
            {expanded ? d.works.collapse : d.works.expand}
            <Icon name={expanded ? "minus" : "plus"} size={18} />
          </button>
        )}
      </div>
    </section>
  );
}
