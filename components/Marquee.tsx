import { marquee } from "@/lib/site";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <section aria-label="Waar we mee werken" className="border-y border-bone/10 py-8 md:py-12">
      <div className="overflow-hidden">
        <ul className="marquee-track">
          {row.map((b, i) => (
            <li
              key={i}
              aria-hidden={i >= marquee.length}
              className="flex shrink-0 items-center gap-10 pr-10 font-display text-4xl text-bone/40 md:gap-16 md:pr-16 md:text-6xl"
            >
              {b}
              <span className="text-bone/20">/</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
