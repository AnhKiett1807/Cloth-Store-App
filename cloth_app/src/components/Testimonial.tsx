import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Placeholder from "./Placeholder";
import { testimonials } from "../data";

export default function Testimonial() {
  const [active, setActive] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);
  const total = testimonials.length;

  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  const handleCardEnter = (idx: number) => {
    clearHoverTimer();
    if (idx === active) return;

    hoverTimer.current = setTimeout(() => {
      setActive(idx);
      hoverTimer.current = null;
    }, 2000);
  };

  const activateCard = (idx: number) => {
    clearHoverTimer();
    setActive(idx);
  };

  useEffect(
    () => () => {
      if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    },
    [],
  );

  const onTouchStart = (e: React.TouchEvent) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) {
      setActive((i) => (i + (dx < 0 ? 1 : -1) + total) % total);
    }
    setTouchX(null);
  };

  return (
    <section className="overflow-hidden py-[72px] text-center">
      <div className="mx-auto max-w-[1100px] px-6">
        <h2 className="mb-2 font-serif text-[32px]">This Is What Our Customers Say</h2>
        <p className="text-[#6b6b6b]">Real words from people who shop with us.</p>
      </div>

      <div
        className="relative mt-12 h-[calc(var(--cw)*0.5_+_48px)] [--cw:clamp(680px,70vw,1120px)] max-[800px]:h-[520px] max-[800px]:[--cw:80vw]"
        onMouseLeave={clearHoverTimer}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {testimonials.map((t, idx) => {
          const half = Math.floor(total / 2);
          const offset = ((idx - active + total + half) % total) - half;
          const isActive = offset === 0;
          const isHidden = Math.abs(offset) > 1;

          return (
            <article
              key={t.name}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              className={`absolute left-1/2 top-6 flex h-[22em] w-[var(--cw)] items-center gap-[2.6em] rounded-lg bg-white px-[3em] text-left text-[calc(var(--cw)_/_45)] shadow-[0_14px_50px_rgba(0,0,0,0.09)] transition-[transform,opacity] duration-[600ms] motion-reduce:transition-none ${isActive ? "translate-x-[-50%] scale-100" : "cursor-pointer translate-x-[calc(-50%_+_var(--o)_*_var(--cw)_*_0.4)] scale-[0.85]"} ${isHidden ? "pointer-events-none opacity-0" : ""} max-[800px]:h-[460px] max-[800px]:flex-col max-[800px]:justify-center max-[800px]:gap-5 max-[800px]:px-6 max-[800px]:text-[15px] max-[800px]:text-center ${isActive ? "max-[800px]:translate-x-[-50%]" : "max-[800px]:translate-x-[calc(-50%_+_var(--o)_*_38vw)]"}`}
              style={
                {
                  "--o": offset,
                  zIndex: total - Math.abs(offset),
                } as CSSProperties
              }
              onMouseEnter={() => handleCardEnter(idx)}
              onMouseLeave={clearHoverTimer}
              onClick={() => activateCard(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  activateCard(idx);
                }
              }}
            >
              <div className="relative h-[13.5em] w-[13.5em] shrink-0 max-[800px]:h-[120px] max-[800px]:w-[120px]">
                <div aria-hidden="true" className="absolute -left-4 top-4 h-full w-full bg-[#d9d9d9]" />
                {t.avatar ? (
                  <img className="relative flex h-full w-full rounded-none object-cover" src={t.avatar} alt={t.name} />
                ) : (
                  <Placeholder className="relative h-full w-full" />
                )}
              </div>
              <div className="flex-1 text-[1em] leading-[1.6]">
                <p>&quot;{t.text}&quot;</p>
                <div className="my-[0.8em] text-[1.15em] tracking-[0.1em] text-[#f5a623]">★★★★★</div>
                <hr className="mb-[0.8em] w-[9em] border-0 border-t border-[#555] max-[800px]:mx-auto" />
                <strong className="block font-serif text-[1.9em] font-normal leading-[1.2]">{t.name}</strong>
                <div className="text-[0.85em] text-[#6b6b6b]">{t.role}</div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}