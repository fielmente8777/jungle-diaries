"use client";

import { useState } from "react";
import { cx } from "./ui";

// Approximate positions on a lat/long grid: x = 60 + (lon - 78) * 400, y = 508 - (lat - 29.5) * 462.
const PLACES = [
  {
    name: "Nainital",
    region: "Kumaon",
    ring: "Within 50 km ring",
    summary: "Lake hills & heritage town paired easily with Corbett stays.",
    cx: 646,
    cy: 564,
    x: 636,
    y: 594,
    anchor: "end",
  },
  {
    name: "Bhimtal",
    region: "Kumaon",
    ring: "Within 50 km ring",
    summary: "Quiet lake valley for unhurried family & weekend breaks.",
    cx: 682,
    cy: 579,
    x: 694,
    y: 602,
    anchor: "start",
  },
  {
    name: "Mukteshwar",
    region: "Kumaon",
    ring: "Within 50 km ring",
    summary: "High orchard ridge with Himalayan peak views and fruit orchards.",
    cx: 719,
    cy: 521,
    x: 719,
    y: 504,
    anchor: "middle",
  },
  {
    name: "Ranikhet",
    region: "Kumaon",
    ring: "Within 50 km ring",
    summary: "Pine meadows, cantonment trails and peaceful hill views.",
    cx: 633,
    cy: 442,
    x: 620,
    y: 436,
    anchor: "end",
  },
  {
    name: "Kausani",
    region: "Kumaon",
    ring: "Within 100 km ring",
    summary: "Panoramic Trisul & Nanda Devi Himalayan skyline stop.",
    cx: 701,
    cy: 350,
    x: 713,
    y: 345,
    anchor: "start",
  },
  {
    name: "Rishikesh",
    region: "Garhwal",
    ring: "Within 100 km ring",
    summary: "Ganga riverfront, forest foothills and retreats.",
    cx: 167,
    cy: 237,
    x: 180,
    y: 232,
    anchor: "start",
  },
  {
    name: "Haridwar",
    region: "Garhwal",
    ring: "Within 100 km ring",
    summary: "Gateway ghats and onward Garhwal travel hub.",
    cx: 126,
    cy: 303,
    x: 114,
    y: 330,
    anchor: "middle",
  },
  {
    name: "Mussoorie",
    region: "Garhwal",
    ring: "Within 150 km ring",
    summary: "Classic hill ridge extension combined with longer Uttarakhand loops.",
    cx: 86,
    cy: 68,
    x: 99,
    y: 74,
    anchor: "start",
  },
] as const;

const BASE_INFO = {
  region: "Ramnagar Base",
  ring: "Central base",
  summary: "Home to Amaltas Villa & Destinn Dhela Retreat — starting point for all safaris and circuits.",
};

const PILLS = ["Jim Corbett", ...PLACES.map((p) => p.name)];

export function JourneysMap() {
  const [selected, setSelected] = useState<string>("Jim Corbett");

  const activePlace = PLACES.find((p) => p.name === selected);
  const info = activePlace
    ? { region: activePlace.region, ring: activePlace.ring, summary: activePlace.summary }
    : BASE_INFO;

  return (
    <div>
      <figure className="tone-paper m-0 rounded-card border border-gold/45 bg-paper p-[clamp(14px,2.2vw,24px)] text-ink shadow-[0_18px_45px_rgba(0,0,0,0.3)]">
        <div className="overflow-hidden rounded-[12px] border border-gold/30 bg-gradient-to-br from-[#FAF6EE] via-[#F7EFE0] to-[#EFE2C8] p-2 shadow-inner">
          <svg viewBox="0 0 800 640" role="img" aria-labelledby="map-title" className="block h-auto w-full">
            <title id="map-title">Destinations Jungle Diaries plans trips to, mapped from Jim Corbett</title>
            <g stroke="#1C2B20" strokeOpacity="0.1" strokeWidth="1">
              {[508, 277, 46].map((y) => (
                <line key={y} x1="0" y1={y} x2="800" y2={y} />
              ))}
              {[60, 260, 460, 660].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="640" />
              ))}
            </g>
            <g fill="#5C6B5D" className="font-sans" fontSize="14" fontWeight="500" letterSpacing="1">
              <text x="6" y="502">29.5° N</text>
              <text x="6" y="271">30° N</text>
              <text x="6" y="40">30.5° N</text>
              <text x="66" y="632">78° E</text>
              <text x="266" y="632">78.5° E</text>
              <text x="466" y="632">79° E</text>
              <text x="666" y="632">79.5° E</text>
            </g>
            <g
              fill="none"
              stroke="#C9931A"
              strokeWidth="1.75"
              strokeDasharray="4 6"
              opacity="0.65"
            >
              <circle cx="510" cy="557" r="208" />
              <circle cx="510" cy="557" r="416" />
              <circle cx="510" cy="557" r="623" />
            </g>
            <g
              fill="#8F6226"
              stroke="#F7EFE0"
              className="font-sans"
              fontSize="14"
              fontWeight="700"
              letterSpacing="1"
              paintOrder="stroke"
              strokeWidth="5"
            >
              <text x="516" y="343">50 km</text>
              <text x="516" y="135">100 km</text>
              <text x="74" y="122">150 km</text>
            </g>
            <g fill="#8F6226" stroke="#F7EFE0" className="font-hand" fontSize="30" opacity="0.65" paintOrder="stroke" strokeWidth="5">
              <text x="250" y="190">Garhwal</text>
              <text x="540" y="392">Kumaon</text>
            </g>

            {/* Route line from Jim Corbett base to selected destination */}
            {activePlace && (
              <g>
                <line
                  x1="510"
                  y1="557"
                  x2={activePlace.cx}
                  y2={activePlace.cy}
                  stroke="#E8BD3A"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <line
                  x1="510"
                  y1="557"
                  x2={activePlace.cx}
                  y2={activePlace.cy}
                  stroke="#A87209"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Base marker */}
            <g
              onClick={() => setSelected("Jim Corbett")}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label="Highlight Jim Corbett base on map"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected("Jim Corbett");
                }
              }}
            >
              <circle
                cx="510"
                cy="557"
                r={selected === "Jim Corbett" ? "24" : "16"}
                fill="#E8BD3A"
                className="transition-all duration-300"
                opacity="0.38"
              />
              <circle cx="510" cy="557" r="10.5" fill="#131C15" />
              <circle cx="510" cy="557" r="5" fill="#E8BD3A" />
            </g>

            {/* Destination markers */}
            {PLACES.map((p) => {
              const isActive = p.name === selected;
              return (
                <g
                  key={p.name}
                  onClick={() => setSelected(p.name)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Highlight ${p.name} on map`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(p.name);
                    }
                  }}
                >
                  {isActive ? (
                    <>
                      <circle cx={p.cx} cy={p.cy} r="18" fill="#E8BD3A" opacity="0.4" />
                      <circle cx={p.cx} cy={p.cy} r="9" fill="#131C15" />
                      <circle cx={p.cx} cy={p.cy} r="4.5" fill="#E8BD3A" />
                    </>
                  ) : (
                    <circle
                      cx={p.cx}
                      cy={p.cy}
                      r="6.5"
                      fill="#1C2B20"
                      stroke="#FAF6EE"
                      strokeWidth="2"
                      className="transition-all duration-200 hover:fill-[#B77E0E]"
                    />
                  )}
                </g>
              );
            })}

            <g stroke="#F7EFE0" className="font-sans pointer-events-none" fontSize="21" fontWeight="600" paintOrder="stroke" strokeWidth="5">
              <text
                x="496"
                y="590"
                textAnchor="end"
                fontWeight="700"
                fill={selected === "Jim Corbett" ? "#8F5B04" : "#131C15"}
              >
                Jim Corbett
              </text>
              <text x="496" y="612" textAnchor="end" fontSize="15" fontWeight="500" fill="#5C6B5D">
                Ramnagar · our base
              </text>
              {PLACES.map((p) => {
                const isActive = p.name === selected;
                return (
                  <text
                    key={p.name}
                    x={p.x}
                    y={p.y}
                    textAnchor={p.anchor}
                    fontWeight={isActive ? "700" : "600"}
                    fill={isActive ? "#8F5B04" : "#1C2B20"}
                  >
                    {p.name}
                  </text>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Live selected destination panel */}
        <div className="mt-3 rounded-[12px] border border-gold/30 bg-[#FAF6EE] px-4 py-3 text-sm shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block size-2.5 rounded-full bg-gold ring-4 ring-gold/25"
              />
              <span className="font-display text-[1.2rem] leading-none text-ink">
                {selected}
              </span>
            </div>
            <span className="rounded-full bg-forest px-3 py-1 text-[0.72rem] font-semibold tracking-[0.06em] text-marigold uppercase">
              {info.region} · {info.ring}
            </span>
          </div>
          <p className="mt-2 text-sm leading-[1.55] text-ink-soft">{info.summary}</p>
        </div>

        <figcaption className="mt-2.5 flex flex-wrap justify-between gap-3 text-[0.8rem] font-medium text-ink-soft">
          <span>Click any destination below or on the map to preview route</span>
          <span>Positions approximate</span>
        </figcaption>
      </figure>

      {/* Interactive destination selector pills */}
      <div aria-label="Key destinations" className="mt-4 flex flex-wrap gap-2">
        {PILLS.map((place) => {
          const isSelected = place === selected;
          return (
            <button
              key={place}
              type="button"
              onClick={() => setSelected(place)}
              aria-pressed={isSelected}
              className={cx(
                "cursor-pointer rounded-card border px-3.5 py-2 text-[0.875rem] leading-none transition-all duration-200 hover:-translate-y-0.5",
                isSelected
                  ? "border-marigold bg-marigold font-semibold text-gold-ink shadow-[0_4px_14px_rgba(232,189,58,0.35)]"
                  : "border-gold/30 bg-[#FAF6EE] font-medium text-ink hover:border-marigold hover:bg-paper",
              )}
            >
              {place}
            </button>
          );
        })}
      </div>
    </div>
  );
}
