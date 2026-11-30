import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: call the subscribe API here
    setEmail("");
  };

  return (
    <section id="newsletter" className="bg-white px-6 py-[72px]">
      <div className="relative mx-auto flex min-h-[480px] max-w-[1100px] items-center justify-center max-[800px]:min-h-0">
        <img
          className="absolute bottom-0 left-0 h-full max-h-[480px] w-auto object-contain object-left-bottom max-[800px]:hidden"
          src="/images/newsletter/left.png"
          alt="Model wearing a mustard yellow coat"
          loading="lazy"
        />

        <div className="relative z-[1] w-full max-w-[480px] text-center">
          <h2 className="mb-[14px] font-serif text-[28px] font-normal">Subscribe To Our Newsletter</h2>
          <p className="mx-auto max-w-[400px] text-[13px] leading-[1.7] text-[#6b6b6b]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis
            ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin
          </p>

          <form className="mt-9 flex flex-col items-center gap-6" onSubmit={handleSubmit}>
            <label className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip:rect(0,0,0,0)]" htmlFor="news-email">
              Email
            </label>
            <input
              id="news-email"
              type="email"
              name="email"
              placeholder="michael@ymail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border-0 bg-white px-5 py-4 text-sm shadow-[0_14px_40px_rgba(0,0,0,0.08)]"
              required
            />
            <button type="submit" className="inline-block rounded-md bg-black px-7 py-3 text-center text-xs text-white shadow-[0_12px_28px_rgba(0,0,0,0.25)] hover:bg-[#333]">
              Subscribe Now
            </button>
          </form>
        </div>

        <img
          className="absolute bottom-0 right-0 h-full max-h-[480px] w-auto object-contain object-right-bottom max-[800px]:hidden"
          src="/images/newsletter/right.png"
          alt="Model wearing a gray oversized blazer"
          loading="lazy"
        />
      </div>
    </section>
  );
}
