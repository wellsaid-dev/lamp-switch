import { useState } from "react";

const ITEMS = [
  { off: "/lamp1_off.jpg", on: "/lamp1_on.jpg", alt: "Item 1" },
  { off: "/lamp2_off.jpg", on: "/lamp2_on.jpg", alt: "Item 2" },
  { off: "/lamp3_off.jpg", on: "/lamp3_on.jpg", alt: "Item 3" },
  { off: "/lamp4_off.jpg", on: "/lamp4_on.jpg", alt: "Item 4" },
  { off: "/lamp1_off.jpg", on: "/lamp1_on.jpg", alt: "Item 1" },
  { off: "/lamp2_off.jpg", on: "/lamp2_on.jpg", alt: "Item 2" },
];

const GROUP_SIZE = 3;

const GROUPS = Array.from(
  { length: Math.ceil(ITEMS.length / GROUP_SIZE) },
  (_, g) => ITEMS.slice(g * GROUP_SIZE, (g + 1) * GROUP_SIZE)
);

const CABLE_PATH = "M 26 -1 V 40 Q 26 57 44 57 H 143 Q 159 57 159 44 V 35";

function CableDefs() {
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute size-0">
      <defs>
        <linearGradient id="cable-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5c61" />
          <stop offset="0.35" stopColor="#333437" />
          <stop offset="1" stopColor="#141517" />
        </linearGradient>
        <linearGradient id="cable-boot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4b4f" />
          <stop offset="0.5" stopColor="#232426" />
          <stop offset="1" stopColor="#101011" />
        </linearGradient>
        <linearGradient id="cable-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cable-plug" cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#55565b" />
          <stop offset="1" stopColor="#121314" />
        </radialGradient>
        <linearGradient id="cable-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6d6d9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Cable({ label, isOn, onToggle }) {
  return (
    <svg viewBox="0 0 200 72" className="block h-auto w-full overflow-visible">
      <path
        d={CABLE_PATH}
        className="fill-none stroke-[#1f2022] stroke-[2.5] [stroke-linecap:round]"
      />
      <path
        d={CABLE_PATH}
        className="translate-x-[-0.7px] translate-y-[-0.7px] fill-none stroke-[#7a7c82] stroke-[0.9] opacity-45 [stroke-linecap:round]"
      />

      <rect
        x="142"
        y="2"
        width="34"
        height="34"
        rx="5"
        className="fill-[url(#cable-plate)] stroke-[#bdbdc0] stroke-[0.5]"
      />
      <circle
        cx="159"
        cy="19"
        r="12.5"
        className="fill-[#cfcfd2] stroke-[#a9a9ad] stroke-[0.6]"
      />
      {[145.5, 172.5].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy="19"
            r="1.5"
            className="fill-[#c4c4c8] stroke-[#9a9a9e] stroke-[0.3]"
          />
          <line
            x1={x - 1}
            y1="19.6"
            x2={x + 1}
            y2="18.4"
            className="stroke-[#8a8a8e] stroke-[0.4]"
          />
        </g>
      ))}

      <rect
        x="148"
        y="8"
        width="22"
        height="22"
        rx="9"
        className="fill-[url(#cable-plug)] stroke-[#0b0b0c] stroke-[0.5]"
      />
      <rect
        x="151"
        y="9"
        width="16"
        height="6"
        rx="3"
        className="fill-[url(#cable-sheen)]"
      />
      <circle
        cx="159"
        cy="19"
        r="5.5"
        className="fill-none stroke-white/15 stroke-[0.8]"
      />
      <circle cx="159" cy="19" r="2" className="fill-[#0d0d0e] opacity-70" />
      <path
        d="M 154.5 28 H 163.5 L 162 36 H 156 Z"
        className="fill-[url(#cable-boot)]"
      />

      <g
        role="switch"
        aria-checked={isOn}
        aria-label={`Toggle ${label}`}
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        className="group/sw cursor-pointer outline-none"
      >
        <rect
          x="66"
          y="42"
          width="68"
          height="30"
          rx="9"
          className="fill-transparent stroke-transparent stroke-[1.5] group-focus-visible/sw:stroke-orange-500"
        />

        <path
          d="M 69 54.9 L 80 53.4 V 60.6 L 69 59.1 Z"
          className="fill-[url(#cable-boot)]"
        />
        <path
          d="M 131 54.9 L 120 53.4 V 60.6 L 131 59.1 Z"
          className="fill-[url(#cable-boot)]"
        />

        <rect
          x="78"
          y="47"
          width="44"
          height="20"
          rx="10"
          className="fill-[url(#cable-body)] stroke-[#0b0b0c] stroke-[0.6]"
        />
        <rect
          x="83"
          y="48.3"
          width="34"
          height="5"
          rx="2.5"
          className="fill-[url(#cable-sheen)]"
        />

        <rect
          x="88"
          y="50.5"
          width="24"
          height="13"
          rx="4.5"
          className="fill-[#0e0e0f]"
        />

        <path
          d="M 100 51.5 H 92.5 a 3.5 3.5 0 0 0 -3.5 3.5 v 4 a 3.5 3.5 0 0 0 3.5 3.5 H 100 Z"
          className="origin-center scale-y-90 fill-[#2a2b2e] transition-[scale,fill] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform-fill group-data-[on=true]/card:scale-y-100 group-data-[on=true]/card:fill-[#5d5f65]"
        />
        <path
          d="M 100 51.5 H 107.5 a 3.5 3.5 0 0 1 3.5 3.5 v 4 a 3.5 3.5 0 0 1 -3.5 3.5 H 100 Z"
          className="origin-center scale-y-100 fill-[#5d5f65] transition-[scale,fill] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] transform-fill group-data-[on=true]/card:scale-y-90 group-data-[on=true]/card:fill-[#2a2b2e]"
        />
        <line
          x1="100"
          y1="51.5"
          x2="100"
          y2="62.5"
          className="stroke-[#0d0d0e] stroke-[0.6] opacity-80"
        />
        <rect
          x="89"
          y="51.5"
          width="22"
          height="11"
          rx="3.5"
          className="pointer-events-none fill-[url(#cable-sheen)] opacity-70"
        />
      </g>
    </svg>
  );
}

export default function ImageToggleGallery() {
  const [lamps, setLamps] = useState(() => ITEMS.map(() => false));
  const allOn = lamps.every(Boolean);

  const toggleLamp = (index) =>
    setLamps((prev) => prev.map((value, i) => (i === index ? !value : value)));

  const toggleAll = () => setLamps(ITEMS.map(() => !allOn));

  return (
    <section className="mx-auto w-full max-w-250 p-4 pt-20">
      <CableDefs />

      <button
        type="button"
        role="switch"
        aria-checked={allOn}
        aria-label="Toggle all lamps"
        data-on={String(allOn)}
        onClick={toggleAll}
        className="group/master fixed right-4 top-4 z-50 flex cursor-pointer items-center gap-3 rounded-full bg-white/80 py-1.5 pl-4 pr-1.5 ring-1 ring-black/5 shadow-lg shadow-black/10 backdrop-blur-md transition-shadow duration-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:right-6 sm:top-6"
      >
        <span className="select-none text-sm font-medium text-neutral-700">
          All lamps
        </span>

        <span className="relative block h-8 w-14 rounded-full bg-neutral-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.25)] transition-[background-color,box-shadow] duration-500 group-data-[on=true]/master:bg-orange-500 group-data-[on=true]/master:shadow-[inset_0_1px_3px_rgba(0,0,0,0.2),0_0_16px_rgba(249,115,22,0.55)]">
          <span className="absolute left-1 top-1 block size-6 rounded-full bg-linear-to-b from-white to-neutral-200 shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-active/master:scale-95 group-data-[on=true]/master:translate-x-6" />
        </span>
      </button>

      <div className="flex w-full flex-col gap-12 lg:gap-20">
        {GROUPS.map((group, g) => (
          <div key={g} className="grid grid-cols-3 gap-4">
            {group.map(({ off, on, alt }, j) => {
              const i = g * GROUP_SIZE + j;
              return (
                <div
                  key={i}
                  data-on={String(lamps[i])}
                  className="group/card flex flex-col"
                >
                  <figure className="relative aspect-4/5 overflow-hidden rounded-2xl bg-neutral-200">
                    <img
                      className="absolute inset-0 size-full object-cover"
                      src={off}
                      alt={alt}
                      decoding="async"
                    />
                    <img
                      className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] motion-reduce:transition-none group-data-[on=true]/card:opacity-100"
                      src={on}
                      alt=""
                      decoding="async"
                    />
                  </figure>

                  <Cable label={alt} isOn={lamps[i]} onToggle={() => toggleLamp(i)} />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}