import type { ReactNode } from "react";
import type { Retention } from "@/lib/retention";

const crop = (file: string, y: string) => ({ backgroundImage: `url(/werk/${file}.webp)`, backgroundPosition: `50% ${y}` });

// Zes diensten, elk met een klein beeld van wat we maken. De beelden zijn versiering; de tekst staat ernaast.
export default function Services({ list, v }: { list: Retention["why"]["list"]; v: Retention["visual"] }) {
  const pics: ReactNode[] = [
    <div key="f" className="v-flow">
      {v.flows.map((row) => (
        <div key={row[0]}>
          {row.map((step, i) => (
            <span key={step} className={["start", "wait", "mail"][i]}>
              {step}
            </span>
          ))}
        </div>
      ))}
    </div>,
    <div key="n" className="v-cal">
      {v.days.map((d) => (
        <b key={d}>{d}</b>
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const mail = { 1: crop("pufferjas", "6%"), 4: crop("parfum", "6%"), 8: crop("huidverzorging", "7%"), 11: crop("streetwear", "12%") }[i];
        return <i key={i} style={mail} className={mail && "full"} />;
      })}
    </div>,
    <div key="d" className="v-fan">
      {["streetwear", "parfum", "huidverzorging"].map((f) => (
        <i key={f} style={crop(f, "0%")} />
      ))}
    </div>,
    <div key="p" className="v-pop">
      <i style={crop("nieuwe-collectie", "6%")} />
      <div>
        <strong>{v.pop[0]}</strong>
        <span>{v.pop[1]}</span>
        <em>{v.pop[2]}</em>
      </div>
    </div>,
    <div key="g" className="v-seg">
      {v.groups.map(([who, what]) => (
        <p key={who}>
          <span>{who}</span>
          <b>{what}</b>
        </p>
      ))}
    </div>,
    <div key="t" className="v-ab">
      {v.test.map((s, i) => (
        <p key={s} className={i ? "win" : undefined}>
          <b>{i ? "B" : "A"}</b>
          <span>{s}</span>
          {i === 1 && <em>{v.picked}</em>}
        </p>
      ))}
    </div>,
  ];
  return (
    <ul className="bento">
      {list.map((l, i) => (
        <li key={l.name} className="rise">
          <div className="pic" aria-hidden>
            {pics[i]}
          </div>
          <h3>{l.name}</h3>
          <p>{l.body}</p>
        </li>
      ))}
    </ul>
  );
}
