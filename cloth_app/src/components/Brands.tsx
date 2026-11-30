import { brands } from "../data";

export default function Brands() {
  return (
    <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-6 px-6 py-12 leading-none [&:hover>span:not(:hover)]:opacity-[0.35]">
      {brands.map((b) => (
        <span key={b.name} className={`cursor-pointer transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.08] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${b.className}`}>
          {b.name}
        </span>
      ))}
    </div>
  );
}
