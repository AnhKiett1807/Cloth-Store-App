import { heroImages } from "../data";

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-[1100px] grid-cols-[1fr_1.1fr_1fr] gap-[26px] px-6 max-[800px]:grid-cols-1">
      <div className="min-h-[420px] overflow-hidden rounded-md bg-[#e0e0e0] pt-[50px] max-[800px]:hidden">
        <img className="block h-full w-full object-cover object-bottom" src={heroImages.left} alt="Man sitting on a wooden box" />
      </div>

      <div className="flex flex-col items-center justify-between gap-5 text-center">
        <img className="block h-28 w-full rounded-md object-cover" src={heroImages.top} alt="Four women in dark and white outfits" />
        <div className="flex flex-col items-center">
          <h1 className="text-[clamp(44px,5.4vw,64px)] font-medium leading-[1.05] text-[#484848]">ULTIMATE</h1>
          <h1 className="text-[clamp(72px,9vw,108px)] font-normal leading-none text-transparent [-webkit-text-stroke:1.5px_#484848]">SALE</h1>
          <p className="my-[10px] mb-[22px] text-sm tracking-[0.16em] text-[#484848]">NEW COLLECTION</p>
          <a href="#new-arrivals" className="inline-block rounded-md bg-black px-10 py-[14px] text-center text-[13px] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:bg-[#333]">SHOP NOW</a>
        </div>
        <img className="block h-28 w-full rounded-md object-cover" src={heroImages.bottom} alt="Two smiling women on a pink background" />
      </div>

      <div className="min-h-[420px] overflow-hidden rounded-md bg-[#e0e0e0] pt-[50px] max-[800px]:hidden">
        <img className="block h-full w-full object-cover object-bottom" src={heroImages.right} alt="Man in a rust turtleneck on a stool" />
      </div>
    </section>
  );
}
