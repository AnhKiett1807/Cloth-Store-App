import { footerLinks } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-[#e6e6e6]">
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 max-[800px]:flex-col">
          <a href="#" className="font-volkhov text-[22px] font-bold tracking-wider">
            FASCO
          </a>
          <nav className="flex flex-wrap gap-7 text-[13px] max-[800px]:justify-center" aria-label="Footer">
            {footerLinks.map((label) => (
              <a key={label} href="#" className="hover:underline">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p className="py-6 pb-8 text-center text-[10px] text-[#6b6b6b]">Copyright © 2026 Xpro . All Rights Reserved.</p>
      </div>
    </footer>
  );
}
