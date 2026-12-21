import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function StartSection({ topic }: { topic?: string }) {
  return (
    <section id="start" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta-box">
          <div>
            <p className="eyebrow star">Klaar voor de volgende stap?</p>
            <h2>
              Laten we het <em>laten gebeuren.</em>
            </h2>
            <p className="lead">
              Vertel kort over je shop en waar je hulp bij zoekt. Je hoort binnen twee werkdagen van ons.
            </p>
            <p className="mailto">
              Of mail direct naar <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <LeadForm topic={topic} />
        </div>
      </div>
    </section>
  );
}
