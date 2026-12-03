import { featuredImage } from "../data";

export default function FeaturedProduct() {
  return (
    <section id="packages" className="relative min-h-[380px] overflow-hidden bg-[#d9d9d9]">
      <div aria-hidden="true" className="absolute inset-0 bg-[#fafafa] [clip-path:polygon(0_0,58.6%_0,46.5%_100%,0_100%)] max-[800px]:hidden" />
      <img className="absolute bottom-0 left-0 z-[1] h-full w-3/5 object-contain object-left-bottom max-[800px]:static max-[800px]:block max-[800px]:h-auto max-[800px]:max-h-[420px] max-[800px]:w-full max-[800px]:bg-[#fafafa]" src={featuredImage} alt="Model wearing the Peaky Blinders outfit" />

      <div className="relative z-[2] ml-[60%] flex min-h-[380px] flex-col items-start justify-center gap-1.5 py-14 pr-12 pl-8 max-[800px]:ml-0 max-[800px]:min-h-0 max-[800px]:px-6 max-[800px]:py-8">
        <p className="text-[13px] text-[#6b6b6b]">Women Collection</p>
        <h2 className="mb-2 font-serif text-[32px] font-normal">Peaky Blinders</h2>
        <h5 className="text-xs font-medium underline">DESCRIPTION</h5>
        <p className="text-[13px] text-[#6b6b6b]">
          Classic tailoring inspired by 1920s style, cut from a soft wool blend that holds its shape.
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs">
          <span>Size:</span>
          <strong className="rounded-full bg-black px-3.5 py-0.5 font-medium text-white">M</strong>
        </div>
        <div className="my-3 text-[28px] font-semibold">$100.00</div>
        <button className="inline-block rounded-md bg-black px-7 py-3 text-center text-sm text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:bg-[#333]">Buy Now</button>
      </div>
    </section>
  );
}
