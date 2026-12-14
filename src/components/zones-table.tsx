import { LuBedDouble, LuCalendar, LuCompass } from "react-icons/lu";

const ZONES = [
  {
    name: "Dhela",
    season: "Open all year",
    note: "Year-round entry near Dhela Road",
    room: null,
  },
  {
    name: "Jhirna",
    season: "Open all year",
    note: "Year-round southern forest zone",
    room: "Jhirna Room",
  },
  {
    name: "Bijrani",
    season: "Opens 15 October",
    note: "Sal forests & open grasslands",
    room: "Bijrani Room",
  },
  {
    name: "Durga Devi",
    season: "Opens 15 October",
    note: "Hilly riverine terrain & birding",
    room: "Durgadevi Room",
  },
  {
    name: "Dhikala",
    season: "Opens 15 November",
    note: "Corbett's iconic vast grassland",
    room: "Dhikala Family Suite",
  },
];

export function ZonesTable() {
  return (
    <>
      {ZONES.map((z) => (
        <li
          key={z.name}
          className="group flex w-full min-w-0 flex-col rounded-card border border-line/60 bg-paper/55 p-5 text-ink transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-paper hover:shadow-xs sm:w-[calc(50%-8px)] lg:w-[calc(33.333333%-11px)]"
        >
          <div className="flex items-center justify-between gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 flex-none items-center justify-center rounded-full border border-gold/40 bg-[#FAF6EE] text-(--eyebrow) transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
            >
              <LuCompass className="size-4.5" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-[#FAF6EE] px-3 py-1 text-small font-semibold text-ink">
              <LuCalendar className="size-3.5 flex-none text-(--eyebrow)" aria-hidden="true" />
              {z.season}
            </span>
          </div>

          <h3 className="mt-5 font-display text-[1.45rem] leading-[1.15] text-ink">
            {z.name}
          </h3>
          <p className="mt-2 text-base leading-[1.55] text-ink-soft">
            {z.note}
          </p>

          <div className="mt-auto pt-4">
            <span className="inline-flex items-center gap-2 text-small font-medium text-ink-soft">
              <LuBedDouble className="size-4 flex-none text-(--eyebrow)" aria-hidden="true" />
              {z.room ? `Amaltas stay · ${z.room}` : "Open through the year"}
            </span>
          </div>
        </li>
      ))}
    </>
  );
}
