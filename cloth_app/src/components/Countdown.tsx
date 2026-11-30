import { useCountdown } from "../hooks/useCountdown";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ seconds }: { seconds: number }) {
  const t = useCountdown(seconds);
  const items: [string, number][] = [
    ["Days", t.days],
    ["Hours", t.hours],
    ["Mins", t.mins],
    ["Secs", t.secs],
  ];

  return (
    <div className="flex gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="w-16 rounded bg-white py-2.5 text-center">
          <strong className="block text-[22px]">{pad(value)}</strong>
          <span className="text-[11px] text-[#6b6b6b]">{label}</span>
        </div>
      ))}
    </div>
  );
}
