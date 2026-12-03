import { useState } from "react";
import { products, tabs } from "../data";
import ProductCard from "./ProductCard";

const COLS = 3;
const ROWS = 2;
const SLOTS = COLS * ROWS;

export default function NewArrivals() {
  const [tab, setTab] = useState("New Arrivals");

  const shown = products.filter((p) => {
    if (tab === "New Arrivals") return p.isNew;
    if (tab === "Bestsellers") return p.isBestseller;
    return p.cat === tab; // Women, Men, Accessories
  });

  const visible = shown.slice(0, SLOTS);
  const padCount = SLOTS - visible.length;
  const sample = visible[0] ?? products[0];

  return (
    <section id="new-arrivals" className="mx-auto max-w-[1100px] px-6 py-[72px] text-center">
      <h2 className="mb-2 text-[32px] font-bold">New Arrivals</h2>
      <p className="text-[#6b6b6b]">Browse the pieces that just landed in our store this season.</p>

      <div className="my-7 flex flex-wrap justify-center gap-2.5">
        {tabs.map((x) => (
          <button
            key={x}
            className={`rounded-md px-[18px] py-2 text-[13px] ${x === tab ? "bg-black text-white" : "bg-[#f4f4f4]"}`}
            onClick={() => setTab(x)}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="mb-10 grid grid-cols-3 gap-6 text-left max-[800px]:grid-cols-2 max-[520px]:grid-cols-1">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {Array.from({ length: padCount }, (_, i) => (
          <div key={`pad-${i}`} aria-hidden="true" className="invisible max-[800px]:hidden">
            <ProductCard product={sample} />
          </div>
        ))}
      </div>

      <button className="inline-block rounded-md bg-black px-7 py-3 text-center text-sm text-white hover:bg-[#333]">
        View More
      </button>
    </section>
  );
}