import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative text-black bg-white">
      {/* container: w-full + overflow-hidden + responsive padding */}
      <div className="max-w-screen-xl w-full mx-auto overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* HERO */}
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-7 py-12 text-center">
          <span className="font-serif font-bold leading-[.95] tracking-[.02em] text-[clamp(3rem,12vw,12rem)]">
            Cloudberry
          </span>
          <p className="text-base opacity-90">A Scent of you in Every Spray</p>
        </div>

        {/* BADGES */}
        <section className="flex justify-center flex-wrap gap-8 py-4 border-b border-black/10 text-center">
          {[
            ["🚚", "Free Shipping Worldwide"],
            ["🕘", "24/7 Customer Support"],
            ["📦", "Safe Packaging"],
            ["🔁", "Hassle-free Returns"],
          ].map(([ico, text]) => (
            <div
              key={text}
              className="min-w-0 flex items-center justify-center gap-2 text-[.95rem] text-black"
            >
              <span className="text-[1.1rem] filter grayscale contrast-100 leading-none">
                {ico}
              </span>
              {text}
            </div>
          ))}
        </section>

        {/* ICONS GRID */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-5">
          {[
            [
              "🌿",
              "Long-lasting Scents",
              "Enjoy a fragrance that lasts all day, from morning to night.",
            ],
            [
              "✅",
              "Natural Fragrance Oils",
              "Crafted with natural and safe ingredients for a gentle aroma.",
            ],
            ["🐰", "Allergy Safe", "Tested and safe for sensitive skin and daily use."],
            [
              "🧪",
              "No-Harmful Chemicals",
              "Free from parabens, phthalates, and synthetic additives.",
            ],
          ].map(([ico, title, desc]) => (
            <div
              key={title}
              className="border border-black/10 rounded-2xl p-4 bg-white text-black transition hover:shadow-[0_4px_10px_rgba(0,0,0,0.08)]"
            >
              <div className="w-[42px] h-[42px] rounded-full border border-black/10 grid place-items-center text-[1.1rem] mb-2 select-none filter grayscale contrast-100 leading-none">
                {ico}
              </div>
              <h3 className="mt-1 mb-1 font-bold">{title}</h3>
              <p className="mb-2 text-[.95rem] opacity-90">{desc}</p>
              <NavLink
                to="/store"
                className="text-xs no-underline text-black border-b border-black pb-[1px]"
              />
            </div>
          ))}
        </section>

        {/* PERF HERO / CTA */}
        <section className="grid grid-cols-1 border-t border-black/10 py-8 md:py-12">
          <div className="max-w-[900px] mx-auto text-center">
            <p className="tracking-[.18em] text-xs font-bold uppercase">
              PURE AND SIMPLE
            </p>
            <h2 className="font-serif font-bold text-[clamp(1.8rem,4.5vw,3.2rem)] leading-[1.05] my-2">
              Cloudberry
            </h2>
            <p className="text-base max-w-prose mx-auto">
              A Scent of you in Every Spray
            </p>

            <ul className="list-none p-0 my-4 grid gap-2 text-black">
              {[
                ["⚡", "Long-lasting, soft sillage"],
                ["🌿", "Paraben-free, phthalate-free"],
                ["♻️", "100% vegan & cruelty-free"],
              ].map(([ico, text]) => (
                <li
                  key={text}
                  className="flex items-center justify-center gap-2 min-w-0"
                >
                  <span className="filter grayscale contrast-100 leading-none">
                    {ico}
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <NavLink
              to="/store"
              className="inline-block px-6 py-3 rounded-full bg-black text-white no-underline font-semibold border border-black transition hover:brightness-105 active:translate-y-px focus:outline-none focus:ring-2 focus:ring-black/30"
            >
              Shop Now
            </NavLink>
          </div>
        </section>
      </div>
    </div>
  );
}
