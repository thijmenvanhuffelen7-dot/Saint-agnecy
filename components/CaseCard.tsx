import Image from "next/image";

type Props = {
  client: string;
  title: string;
  tag: string;
  image: string;
  stat: string;
  priority?: boolean;
  className?: string;
};

export default function CaseCard({ client, title, tag, image, stat, className = "" }: Props) {
  return (
    <article className={`case group relative block ${className}`} tabIndex={0} data-cursor>
      <div className="case-media relative aspect-[4/5] overflow-hidden rounded-[2px] bg-ink-soft">
        <Image
          src={image}
          alt={`${client}: ${title}`}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-5 top-5 rounded-full bg-ink/60 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-bone backdrop-blur-md">
          {tag}
        </span>
        <span className="absolute bottom-5 right-5 font-display text-3xl text-bone md:text-5xl">{stat}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="eyebrow mb-2">{client}</p>
          <h3 className="case-title relative text-xl leading-snug md:text-2xl">
            <span>{title}</span>
            <span aria-hidden className="text-saint">{title}</span>
          </h3>
        </div>
        <span aria-hidden className="mt-1 text-2xl transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
    </article>
  );
}
