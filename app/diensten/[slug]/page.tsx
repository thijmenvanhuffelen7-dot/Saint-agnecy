import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import StartSection from "@/components/StartSection";
import { allServices, categories, getService } from "@/lib/services";
import { steps } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.short,
    alternates: { canonical: `/diensten/${s.slug}` },
    openGraph: { title: `${s.title} · Saint Agency`, description: s.short, url: `/diensten/${s.slug}` },
  };
}

export default async function Dienst({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const cat = categories.find((c) => c.key === s.cat)!;
  const related = allServices.filter((x) => x.cat === s.cat && x.slug !== s.slug).slice(0, 3);
  const more = related.length < 3 ? allServices.filter((x) => x.cat !== s.cat).slice(0, 3 - related.length) : [];

  // Laatste woord(en) van de titel blauw, zoals de andere koppen
  const words = s.title.split(" ");
  const tail = words.length > 2 ? words.splice(-2).join(" ") : words.splice(-1).join(" ");

  return (
    <>
      <section className="svc-hero">
        <div className="orbs" aria-hidden>
          <span className="a" />
          <span className="b" />
        </div>
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> / <a href="/diensten">Diensten</a> / <span>{s.title}</span>
          </p>
          <p className="eyebrow star">{cat.title}</p>
          <h1>
            {words.join(" ")} <span className="grad">{tail}</span>
          </h1>
          <p className="lead">{s.intro}</p>
          <div className="hero-cta">
            <a href="#start" className="btn o lg">
              Bespreek je kansen
              <Arrow />
            </a>
            <a href="#wat-je-krijgt" className="link">
              Wat je krijgt <Arrow dir="s" />
            </a>
          </div>
        </div>
      </section>

      <section id="wat-je-krijgt" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Wat je krijgt</p>
              <h2 className="rise">
                Geen losse acties. <span className="grad">Een plan dat klopt.</span>
              </h2>
            </div>
            <p className="lead rise">{s.short}</p>
          </div>
          <div className="svc-grid rise">
            <ul className="svc-points">
              {s.points.map((p, i) => (
                <li key={p}>
                  <b>0{i + 1}</b>
                  {p}
                </li>
              ))}
            </ul>
            <div className="svc-fit">
              <small>Voor wie?</small>
              <p>{s.fit}</p>
              <a href="#start" className="link" style={{ color: "var(--bg)" }}>
                Past dit bij jou? Vraag een gratis analyse aan <Arrow />
              </a>
            </div>
          </div>
          <ol className="steps3">
            {steps.map((st, i) => (
              <li key={st.kicker} className="rise" style={{ transitionDelay: `${i * 0.08}s` }}>
                <small>{st.kicker}</small>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Werkt goed samen met</p>
          <div className="related">
            {[...related, ...more].map((r) => (
              <a key={r.slug} href={`/diensten/${r.slug}`}>
                <span>
                  {r.title} <Arrow />
                </span>
                <p>{r.short}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <StartSection topic={s.title} />
    </>
  );
}
