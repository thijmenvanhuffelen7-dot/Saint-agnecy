export default function Logo() {
  return (
    <span className="logo">
      <span className="box" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </svg>
      </span>
      <span>
        SAINT<span className="dot">.</span>
      </span>
    </span>
  );
}
