import { useState } from "react";
import { dealImages } from "../data";
import Countdown from "./Countdown";

const DEAL_SECONDS = 2 * 86400 + 6 * 3600 + 5 * 60 + 30;
const VISIBLE = 3;

export default function Deals() {
  const [start, setStart] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const pages = Math.max(1, dealImages.length - VISIBLE + 1);
  const shown = dealImages.slice(start, start + VISIBLE);

  const go = (s: number) => {
    setStart(s);
    setActive(null);
  };
  const prev = () => go((start - 1 + pages) % pages);
  const next = () => go((start + 1) % pages);

  return (
    <section id="deals" className="mt-6 overflow-hidden bg-[#f4f4f4] py-16">
      <div className="mx-auto grid max-w-[1100px] grid-cols-[1fr_1.4fr] items-center gap-10 px-6 max-[800px]:grid-cols-1">
        <div>
          <h2 className="mb-2 text-[32px]">Deals Of The Month</h2>
          <p className="text-[#6b6b6b]">
            Discover limited-time offers on selected pieces from our latest collection.
          </p>
          <button className="my-5 mb-7 inline-block rounded-md bg-black px-7 py-3 text-center text-sm text-white hover:bg-[#333]">Buy Now</button>
          <h4 className="mb-3">Hurry, Before It's Too Late!</h4>
          <Countdown seconds={DEAL_SECONDS} />
        </div>

        <div className="relative min-w-0">
          <button className="absolute left-[-20px] top-1/2 z-[2] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-[26px] leading-none shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-transform hover:scale-110 motion-reduce:transition-none max-[800px]:left-1" onClick={prev} aria-label="Previous deals">
            ‹
          </button>

          <div className="flex min-h-[340px] items-start gap-4">
            {shown.map((d, i) => {
              const n = start + i;
              const isActive = n === active;
              return (
                <button
                  key={d.src}
                  className={`relative h-[280px] min-w-0 flex-1 overflow-hidden rounded-md bg-[#d9d9d9] text-left transition-[height] duration-[350ms] animate-deal-in motion-reduce:animate-none motion-reduce:transition-none ${isActive ? "h-[340px]" : ""}`}
                  onClick={() => setActive(isActive ? null : n)}
                  aria-pressed={isActive}
                >
                  <img className="block h-full w-full object-cover" src={d.src} alt={d.alt} />
                  <span className={`pointer-events-none absolute bottom-5 left-0 min-w-[120px] bg-white px-[18px] py-3 transition-[opacity,transform] duration-300 motion-reduce:transition-none ${isActive ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                    <small className="flex items-center gap-2 text-[11px] text-[#6b6b6b]">
                      {String(n + 1).padStart(2, "0")}
                      <span className="h-px w-6 bg-[#6b6b6b]" />
                      {d.title}
                    </small>
                    <strong className="mt-1 block text-lg font-medium">{d.discount}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <button className="absolute right-[-20px] top-1/2 z-[2] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-[26px] leading-none shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-transform hover:scale-110 motion-reduce:transition-none max-[800px]:right-1" onClick={next} aria-label="Next deals">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
