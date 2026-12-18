import Image from "next/image";
import type { Case } from "@/lib/site";

export default function CaseCard({ client, title, tag, year, image }: Case) {
  return (
    <article className="case group relative block">
      <div className="case-media relative aspect-[4/5] overflow-hidden bg-ink-soft">
        {image ? (
          <Image src={image} alt={`${client}: ${title}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-end p-6 md:p-8">
            <p className="font-display text-[14vw] text-bone/90 md:text-[5vw]">{client}</p>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-bone/15 pt-4">
        <div className="min-w-0">
          <h3 className="case-title relative text-xl leading-snug md:text-2xl">
            <span>{title}</span>
            <span aria-hidden className="text-saint">{title}</span>
          </h3>
          <p className="mt-1 text-sm text-bone/50">{client}, {tag.toLowerCase()}</p>
        </div>
        <span className="shrink-0 text-sm text-bone/50">{year}</span>
      </div>
    </article>
  );
}
