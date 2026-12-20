"use client";

import { useState } from "react";
import { useDict, pick } from "@/lib/i18n/useDict";
import { skillGroups } from "@/content/skills";
import { cn } from "@/lib/utils";

/** One material per layer, top to bottom: [top face, left face, right face]. */
const MATERIALS: [string, string, string][] = [
  ["#f7f9f8", "#cfd7d6", "#aab5b4"],
  ["#15848b", "#0c666c", "#084a4f"],
  ["#93a09f", "#74817f", "#596664"],
  ["#2b3b3f", "#1a272a", "#101a1c"],
];

// Isometric slab: half-width and half-height of the top face, thickness, spacing.
const HW = 210;
const HH = 112;
const THICK = 24;
const GAP = 74;

const face = (y: number) => `M0 ${y - HH}L${HW} ${y}L0 ${y + HH}L${-HW} ${y}Z`;

/** A full stack, literally: the list and the drawing share order and colour. */
export function Skills() {
  const { d, locale } = useDict();
  const [raised, setRaised] = useState<string | null>(null);
  const layers = skillGroups.map((g, i) => ({
    ...g,
    i,
    colors: MATERIALS[i % MATERIALS.length],
  }));
  const height = HH * 2 + GAP * (layers.length - 1) + THICK + 80;

  return (
    <section id="skills" className="section bg-wall-lit">
      <div className="wrap">
        <h2>{d.skills.title}</h2>
        <p className="lead mt-4">{d.skills.lead}</p>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <svg
            viewBox={`-250 ${-HH - 24} 520 ${height}`}
            aria-hidden
            className="mx-auto w-full max-w-[30rem]"
          >
            <defs>
              <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="11" />
              </filter>
              <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.34" />
                <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              {layers.map(({ id, i }) => (
                <clipPath key={id} id={`face-${i}`}>
                  <path d={face(i * GAP)} />
                </clipPath>
              ))}
            </defs>

            {/* bottom layer first: later shapes paint over earlier ones */}
            {[...layers].reverse().map(({ id, i, colors: [top, left, right] }) => {
              const y = i * GAP;
              const floor = i === layers.length - 1;
              return (
                <g key={id}>
                  {/* the shadow lands on the floor, or on the face of the layer below */}
                  <g clipPath={floor ? undefined : `url(#face-${i + 1})`}>
                    <path
                      d={face(y + THICK)}
                      transform={floor ? "translate(14 16)" : "translate(12 26)"}
                      fill="#172124"
                      opacity="0.42"
                      filter="url(#soft)"
                    />
                  </g>
                  <g
                    className="layer"
                    data-raised={raised === id}
                    onPointerEnter={() => setRaised(id)}
                    onPointerLeave={() => setRaised(null)}
                  >
                    <path d={`M${-HW} ${y}L0 ${y + HH}V${y + HH + THICK}L${-HW} ${y + THICK}Z`} fill={left} />
                    <path d={`M${HW} ${y}L0 ${y + HH}V${y + HH + THICK}L${HW} ${y + THICK}Z`} fill={right} />
                    <path d={face(y)} fill={top} />
                    <path d={face(y)} fill="url(#sheen)" />
                    <path
                      d={`M${-HW} ${y}L0 ${y + HH}L${HW} ${y}`}
                      fill="none"
                      stroke="#fff"
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                    />
                  </g>
                </g>
              );
            })}
          </svg>

          <ol>
            {layers.map(({ id, label, items, colors }) => (
              <li
                key={id}
                onPointerEnter={() => setRaised(id)}
                onPointerLeave={() => setRaised(null)}
                className={cn(
                  "flex gap-5 border-t border-wall-shade py-6 transition-opacity duration-200 first:border-t-0",
                  raised && raised !== id && "opacity-60",
                )}
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-4 w-4 shrink-0 rounded-[3px] shadow-[inset_1px_1px_0_rgb(255_255_255/0.4),1px_2px_3px_rgb(23_33_36/0.4)]"
                  style={{ background: colors[0] }}
                />
                <div>
                  <h3>{pick(label, locale)}</h3>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-slate">
                    {items.map((item) => (
                      <li key={item}><bdi>{item}</bdi></li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
