import Calc from "@/components/home/Calc";
import Mail from "@/components/home/Mail";
import Mails from "@/components/home/Mails";
import Steps from "@/components/home/Steps";
import LeadForm from "@/components/LeadForm";
import type { Lang } from "@/lib/i18n";
import { retention } from "@/lib/retention";
import { site } from "@/lib/site";

export default function HomeView({ lang }: { lang: Lang }) {
  const c = retention[lang];
  const front = c.hero.front;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="ret">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero: de mails na een eerste bezoek, als mappen op volgorde van dag */}
      <section id="top" className="r-hero">
        <div className="r-wrap r-hero-top">
          <h1>
            <span>{c.hero.h1[0]}</span> <span>{c.hero.h1[1]}</span>
          </h1>
          <p>{c.hero.lead}</p>
          <a href="#start" className="r-btn">
            {c.hero.cta}
          </a>
        </div>
        <div className="folders">
          {c.hero.folders.map((f, i) => (
            <a href="#mails" key={f.tab} className={`folder f${i + 1}`}>
              <span className="tab">{f.tab}</span>
              <span className="row">
                <b>{f.when}</b>
                <span>{f.subject}</span>
              </span>
            </a>
          ))}
          <div className="folder f4">
            <span className="tab">{front.tab}</span>
            <div className="front">
              <div>
                <p className="front-title">{front.title}</p>
                <p className="front-body">{front.body}</p>
                <a href="#mails" className="r-link">
                  {front.link}
                </a>
              </div>
              <Mail shop="koffie" variant={3} from={c.mails.from.koffie} {...c.mails.copy.koffie[3]} />
            </div>
          </div>
        </div>
      </section>

      <section id="mails" className="r-mails">
        <Mails lang={lang} />
      </section>

      <section id="rekenen" className="r-calc">
        <Calc lang={lang} />
      </section>

      <section id="wat-je-krijgt" className="r-get">
        <div className="r-wrap get">
          <div className="get-side">
            <h2>{c.get.h2}</h2>
            <Mail shop="kleding" variant={0} from={c.mails.from.kleding} {...c.mails.copy.kleding[0]} />
          </div>
          <div className="get-list">
            {c.get.items.map((it) => (
              <div key={it.title} className="get-item rise">
                <h3>{it.title}</h3>
                <ul>
                  {it.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="waarom" className="r-why">
        <div className="r-wrap">
          <div className="how-head">
            <h2 className="rise">{c.why.h2}</h2>
            <p className="rise">{c.why.lead}</p>
          </div>
          <table className="versus rise">
            <thead>
              <tr>
                <th scope="col">{c.why.them}</th>
                <th scope="col">{c.why.us}</th>
              </tr>
            </thead>
            <tbody>
              {c.why.rows.map(([them, us]) => (
                <tr key={us}>
                  <td>{them}</td>
                  <td>{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="aanpak" className="r-how">
        <div className="r-wrap">
          <div className="how-head">
            <h2 className="rise">{c.how.h2}</h2>
            <p className="rise">{c.how.lead}</p>
          </div>
          <Steps steps={c.how.steps} />
        </div>
      </section>

      <section id="over" className="r-about">
        <div className="r-wrap about2">
          <h2 className="rise">{c.about.h2}</h2>
          <div className="rise">
            <p className="about-text">
              {c.about.text.map((part, i) => (part.startsWith("*") ? <mark key={i}>{part.slice(1)}</mark> : part))}
            </p>
            <a href="#start" className="r-btn">
              {c.about.cta}
            </a>
          </div>
        </div>
      </section>

      <section id="vragen" className="r-faq">
        <div className="faq-top">
          <div className="r-wrap">
            <h2 className="rise">{c.faq.h2}</h2>
          </div>
        </div>
        {c.faq.items.map((f) => (
          <div className="band" key={f.q}>
            <div className="r-wrap rise">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="start" className="r-start">
        <div className="r-wrap">
          <div>
            <h2 className="rise">{c.start.h2}</h2>
            <p className="rise">{c.start.lead}</p>
            <a className="r-link rise" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <LeadForm lang={lang} mailTool={{ label: c.start.toolLabel, options: c.start.tools }} />
        </div>
      </section>
    </div>
  );
}
