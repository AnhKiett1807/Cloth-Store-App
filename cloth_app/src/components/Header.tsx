import { Link } from "react-router-dom";
import { navLinks } from "../data";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#e6e6e6] bg-white">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-[14px]">
        <Link to="/" className="font-volkhov text-[22px] font-bold tracking-wider">FASCO</Link>

        <nav className="flex gap-7 text-sm max-[800px]:hidden">
          {navLinks.map((l) => (
            <a key={l.id} href={`/#${l.id}`} className="py-1 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" render={<Link to="/login" />}>
            Sign In
          </Button>
          <Button render={<Link to="/register" />}>
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
}