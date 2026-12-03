import { features } from "../data";

export default function Features() {
  return (
    <section className="mx-auto grid max-w-[1100px] grid-cols-4 gap-5 px-6 py-10 max-[800px]:grid-cols-1">
      {features.map((f) => (
        <div key={f.title} className="flex items-center gap-3 text-sm">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e6e6e6]" aria-hidden="true">✦</div>
          <div>
            <strong>{f.title}</strong>
            <div className="text-[13px] text-[#6b6b6b]">{f.text}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
