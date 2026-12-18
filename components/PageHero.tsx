import SplitHeading from "./SplitHeading";

export default function PageHero({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="pb-20 pt-40 md:pb-32 md:pt-56">
      <div className="container-x">
        <SplitHeading as="h1" trigger="load" text={title} className="font-display text-[16vw] md:text-[10vw]" />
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
