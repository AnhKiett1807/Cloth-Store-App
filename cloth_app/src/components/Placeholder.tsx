type Props = { className?: string; label?: string };

export default function Placeholder({ className = "", label = "" }: Props) {
  return (
    <div className={`flex items-center justify-center bg-[#d9d9d9] text-center text-[13px] text-[#8a8a8a] ${className}`} aria-hidden="true">
      {label}
    </div>
  );
}
