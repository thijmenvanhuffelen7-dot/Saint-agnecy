import { brands } from "@/lib/site";

export default function Marquee() {
  const row = [...brands, ...brands];
  return (
    <section aria-label="Merken waarmee we werken" className="border-y border-bone/10 py-10 md:py-14">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="marquee-track">
          {row.map((b, i) => (
            <li
              key={i}
              aria-hidden={i >= brands.length}
              className="flex shrink-0 items-center gap-12 pr-12 font-display text-4xl text-bone/55 md:gap-20 md:pr-20 md:text-6xl"
            >
              {b}
              <span className="h-2 w-2 rounded-full bg-saint/80" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
