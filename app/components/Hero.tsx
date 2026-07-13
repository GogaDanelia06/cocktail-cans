"use client";

import { useRef, useState } from "react";
import { Can, type CanColors } from "./Can";
import { Cherry, Blueberry } from "./Fruits";

type Flavor = {
  id: string;
  name: string;
  price: string;
  bgWord: string;
  /** page radial-gradient backdrop */
  glow: string;
  bg: string;
  accentText: string;
  can: CanColors;
};

const FLAVORS: Flavor[] = [
  {
    id: "cherry",
    name: "Cherry Mojito",
    price: "$3.99",
    bgWord: "CHERRY MOJITO",
    bg: "#04100a",
    glow: "#0e5e35",
    accentText: "#8df0b4",
    can: {
      deep: "#053a1e",
      edge: "#0c6b34",
      light: "#43d674",
      base: "#179a47",
      fruit: "cherry",
      scriptWord: "cherry",
    },
  },
  {
    id: "blueberry",
    name: "Blueberry Fizz",
    price: "$4.49",
    bgWord: "BLUEBERRY FIZZ",
    bg: "#050918",
    glow: "#1c3d8f",
    accentText: "#9db8ff",
    can: {
      deep: "#0d1f55",
      edge: "#1b3a96",
      light: "#6c8ef0",
      base: "#3257c4",
      fruit: "blueberry",
      scriptWord: "blueberry",
    },
  },
];

/** floating fruit slots: position + size + animation timing */
const FRUIT_SLOTS = [
  { cls: "left-[6%] top-[16%]", size: 64, inDelay: 0.05, dur: 7 },
  { cls: "left-[-7%] bottom-[30%]", size: 44, inDelay: 0.18, dur: 5.5 },
  { cls: "right-[2%] top-[8%]", size: 52, inDelay: 0.1, dur: 6.5 },
  { cls: "right-[-9%] top-[42%]", size: 68, inDelay: 0.26, dur: 7.5 },
  { cls: "left-[12%] bottom-[4%]", size: 38, inDelay: 0.34, dur: 5 },
  { cls: "right-[16%] bottom-[-2%]", size: 30, inDelay: 0.42, dur: 6 },
];

const BUBBLES = [
  { left: "12%", bottom: "8%", size: 10, dur: 9, delay: 0 },
  { left: "22%", bottom: "4%", size: 7, dur: 11, delay: 2 },
  { left: "38%", bottom: "6%", size: 12, dur: 8, delay: 4 },
  { left: "55%", bottom: "3%", size: 8, dur: 12, delay: 1 },
  { left: "68%", bottom: "7%", size: 11, dur: 9.5, delay: 5 },
  { left: "82%", bottom: "5%", size: 7, dur: 10.5, delay: 3 },
  { left: "90%", bottom: "10%", size: 9, dur: 8.5, delay: 6 },
];

const NAV_ITEMS = ["Home", "Ingredients", "Taste", "Shop", "Reviews"];

export function Hero() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fruitsRef = useRef<HTMLDivElement>(null);

  const flavor = FLAVORS[active];

  function switchTo(i: number) {
    if (i === active || leaving !== null) return;
    setLeaving(active);
    setActive(i);
  }

  /* subtle cursor parallax on can + fruits */
  function onMouseMove(e: React.MouseEvent) {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    if (stageRef.current)
      stageRef.current.style.transform = `translate(${x * 14}px, ${y * 10}px)`;
    if (fruitsRef.current)
      fruitsRef.current.style.transform = `translate(${x * 28}px, ${y * 20}px)`;
  }

  const FruitArt = flavor.can.fruit === "cherry" ? Cherry : Blueberry;

  return (
    <main
      onMouseMove={onMouseMove}
      className="relative flex min-h-dvh flex-1 flex-col overflow-hidden pb-24 md:block md:pb-0"
      style={{ background: flavor.bg, transition: "background 0.8s ease" }}
    >
      {/* flavor-tinted radial backdrops, crossfading */}
      {FLAVORS.map((f, i) => (
        <div
          key={f.id}
          aria-hidden
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: i === active ? 1 : 0,
            background: `radial-gradient(ellipse 90% 75% at 50% 42%, ${f.glow} 0%, ${f.bg} 72%)`,
          }}
        />
      ))}
      {/* vignette */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 110% 90% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* carbonation bubbles */}
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          aria-hidden
          className="bubble absolute rounded-full border border-white/25 bg-white/10"
          style={{
            left: b.left,
            bottom: b.bottom,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* ---------- nav ---------- */}
      <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-10">
        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-white/80">
            <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
          </span>
          <span className="text-lg font-semibold tracking-tight">cana.</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-md md:flex">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item}
              href="#"
              className={
                i === 0
                  ? "rounded-full bg-[#cdbcff] px-4 py-1.5 text-xs font-semibold text-zinc-900"
                  : "rounded-full px-4 py-1.5 text-xs text-white/65 transition hover:text-white"
              }
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#"
          className="rounded-full border border-white/25 px-5 py-2 text-xs font-medium text-white/85 transition hover:border-white/60 hover:text-white"
        >
          Contact Us
        </a>
      </header>

      {/* ---------- center stage: word, can, fruits ---------- */}
      <div className="relative z-10 order-2 mt-10 grid place-items-center md:absolute md:inset-0 md:mt-0">
        {/* giant background word */}
        <div className="pointer-events-none absolute top-[24%] w-full select-none overflow-hidden text-center">
          {FLAVORS.map((f, i) => (
            <span
              key={f.id}
              className="absolute inset-x-0 mx-auto text-[9vw] font-black leading-none tracking-tighter transition-opacity duration-700"
              style={{ color: f.accentText, opacity: i === active ? 0.12 : 0 }}
            >
              {f.bgWord}
            </span>
          ))}
          {/* spacer to give the absolute spans height */}
          <span className="invisible text-[9vw] font-black leading-none">
            {flavor.bgWord}
          </span>
        </div>

        <div ref={stageRef} style={{ transition: "transform 0.4s ease-out" }}>
          <div className="relative mt-6 w-[240px] sm:w-[280px] md:w-[320px]">
            {/* glow under the can */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 h-[120%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700"
              style={{ background: `${flavor.glow}55` }}
            />

            {/* leaving can spins out */}
            {leaving !== null && (
              <div
                className="can-out absolute inset-0 rotate-[-10deg]"
                onAnimationEnd={() => setLeaving(null)}
              >
                <Can colors={FLAVORS[leaving].can} className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]" />
              </div>
            )}

            {/* active can spins in */}
            <div key={flavor.id} className="can-in">
              <div className="rotate-[-10deg]">
                <Can colors={flavor.can} className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]" />
              </div>
            </div>

            {/* floating fruit, re-enter on flavor switch */}
            <div
              ref={fruitsRef}
              key={`fruits-${flavor.id}`}
              className="pointer-events-none absolute inset-0"
              style={{ transition: "transform 0.5s ease-out" }}
            >
              {FRUIT_SLOTS.map((slot, i) => (
                <div
                  key={i}
                  className={`fruit-in absolute ${slot.cls}`}
                  style={{ animationDelay: `${slot.inDelay}s` }}
                >
                  <div
                    className="float"
                    style={{
                      animationDuration: `${slot.dur}s`,
                      animationDelay: `${-i * 1.3}s`,
                    }}
                  >
                    <FruitArt size={slot.size} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- left copy ---------- */}
      <div className="relative z-20 order-1 max-w-sm px-6 pt-28 md:absolute md:left-12 md:top-1/2 md:max-w-sm md:-translate-y-1/2 md:px-0 md:pt-0 lg:left-16">
        <h1
          className="fade-up font-script text-6xl leading-[1.18] text-[#dfe6ff] md:text-8xl"
          style={{ textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
        >
          Pure
          <br />
          Zero
        </h1>
        <p
          className="fade-up mt-6 max-w-[250px] text-sm leading-relaxed text-white/55"
          style={{ animationDelay: "0.15s" }}
        >
          Unleash the crisp taste of a zero-proof cocktail. Refreshment
          redefined in every bubble — all in one sleek can.
        </p>
        <div
          className="fade-up mt-8 flex items-center gap-3"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#"
            className="rounded-full bg-[#cdbcff] px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-white"
          >
            Shop Now
          </a>
          <a
            href="#"
            aria-label="Explore flavors"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white/80 transition hover:border-white/70 hover:text-white"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M3 13 L13 3 M6 3 h7 v7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* ---------- script overlay ---------- */}
      <div
        className="fade-up pointer-events-none relative z-30 order-3 -mt-20 pr-6 text-right font-script text-5xl leading-[1.3] text-[#e7edff] sm:text-6xl md:absolute md:bottom-16 md:right-12 md:mt-0 md:pr-0 md:text-7xl lg:right-16"
        style={{
          animationDelay: "0.4s",
          textShadow: "0 8px 40px rgba(0,0,0,0.55)",
        }}
      >
        Refreshingly
        <br />
        Clean
      </div>

      {/* ---------- flavor switcher ---------- */}
      <aside className="absolute right-6 top-24 z-40 hidden md:right-12 md:block lg:right-16">
        <div className="flex gap-3">
          {FLAVORS.map((f, i) => (
            <button
              key={f.id}
              onClick={() => switchTo(i)}
              className={`flex w-[96px] cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-3 backdrop-blur-md transition-all duration-300 ${
                i === active
                  ? "border-white/40 bg-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
                  : "border-white/10 bg-white/[0.03] opacity-60 hover:opacity-100"
              }`}
            >
              <Can colors={f.can} className="h-16 w-auto" />
              <span className="text-[10px] font-medium leading-tight">
                {f.name}
              </span>
              <span className="text-[9px] text-white/50">{f.price}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <button
            aria-label="Previous flavor"
            onClick={() => switchTo((active - 1 + FLAVORS.length) % FLAVORS.length)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-white/15 text-xs text-white/50 transition hover:border-white/50 hover:text-white"
          >
            ←
          </button>
          <button
            aria-label="Next flavor"
            onClick={() => switchTo((active + 1) % FLAVORS.length)}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-white/15 text-xs text-white/50 transition hover:border-white/50 hover:text-white"
          >
            →
          </button>
        </div>
      </aside>

      {/* mobile flavor switcher */}
      <div className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 gap-2 md:hidden">
        {FLAVORS.map((f, i) => (
          <button
            key={f.id}
            onClick={() => switchTo(i)}
            className={`rounded-full border px-4 py-1.5 text-[11px] transition ${
              i === active
                ? "border-white/50 bg-white/15 text-white"
                : "border-white/15 text-white/55"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* ---------- bottom-left mark ---------- */}
      <div className="absolute bottom-8 left-6 z-20 hidden items-center gap-3 md:left-12 md:flex lg:left-16">
        <span className="grid h-6 w-6 place-items-center rounded-full border border-white/30 text-[9px] text-white/60">
          ◎
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">
          Premium cocktails — est. 2026
        </span>
      </div>
    </main>
  );
}
