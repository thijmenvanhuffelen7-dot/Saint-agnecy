export default function NotFound() {
  return (
    <section className="hero" style={{ minHeight: "70svh" }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>
          Deze pagina <em>bestaat niet.</em>
        </h1>
        <div style={{ marginTop: 40 }}>
          <a href="/" className="btn p">
            Terug naar home
          </a>
        </div>
      </div>
    </section>
  );
}
