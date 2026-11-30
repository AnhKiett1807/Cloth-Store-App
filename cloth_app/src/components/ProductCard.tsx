import type { Product } from "../data";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-md p-3 shadow-[0_4px_16px_rgba(0,0,0,0.07)]">
      <img className="mb-3 block h-[220px] w-full rounded object-cover bg-[#d9d9d9]" src={product.image} alt={product.name} />
      <div className="flex items-center justify-between text-sm">
        <strong>{product.name}</strong>
        <span className="text-[13px] tracking-wide text-[#f5a623]">★★★★★</span>
      </div>
      <div className="text-[13px] text-[#6b6b6b]">{product.brand}</div>
      <div className="mt-1 font-semibold">${product.price.toFixed(2)}</div>
    </article>
  );
}