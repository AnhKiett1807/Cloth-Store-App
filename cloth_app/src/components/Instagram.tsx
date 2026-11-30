import { instagramImages } from "../data";

export default function Instagram() {
  return (
    <section className="overflow-hidden py-[72px] text-center">
      <h2 className="mb-2 text-[32px]">Follow Us On Instagram</h2>
      <p className="text-[#6b6b6b]">Tag your outfits with #fasco to be featured.</p>
      <div className="mt-12 grid w-full grid-cols-7 items-center max-[800px]:grid-cols-[repeat(7,140px)] max-[800px]:overflow-x-auto">
        {instagramImages.map((d) => (
          <div key={d.src} className="aspect-[5/6] overflow-hidden bg-[#d9d9d9] even:aspect-[2/3]">
            <img className="block h-full w-full object-cover" src={d.src} alt={d.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
