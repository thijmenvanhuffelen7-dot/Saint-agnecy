export default function Arrow({ dir = "ne" }: { dir?: "ne" | "e" | "s" }) {
  const d = dir === "e" ? "M4 12h15M13 6l6 6-6 6" : dir === "s" ? "M12 4v15M6 13l6 6 6-6" : "M7 17L17 7M8 7h9v9";
  return (
    <svg className="ar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
