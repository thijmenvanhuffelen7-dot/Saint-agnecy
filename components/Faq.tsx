export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0}>
          <summary>
            {item.q}
            <span className="pm" aria-hidden>
              +
            </span>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
