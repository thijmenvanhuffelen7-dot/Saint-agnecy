import SplitHeading from "./SplitHeading";

export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-40 md:pb-32 md:pt-56">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[25vw] -top-[30vw] h-[60vw] w-[60vw] rounded-full bg-saint/15 blur-[140px]"
      />
      <div className="container-x relative">
        <div className="load-fade mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-saint" />
          <span className="eyebrow text-bone/70">{eyebrow}</span>
        </div>
        <SplitHeading as="h1" trigger="load" dot text={title} className="font-display text-[16vw] md:text-[10vw]" />
        <p
          className="load-fade mt-10 max-w-xl text-lg leading-relaxed text-bone/70 md:mt-14 md:text-xl"
          style={{ animationDelay: "0.5s" }}
        >
          {intro}
        </p>
      </div>
    </section>
  );
}
