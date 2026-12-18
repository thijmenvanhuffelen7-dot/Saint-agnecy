export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-start font-display leading-none ${className}`}>
      Saint Agency
      <span aria-hidden className="ml-[0.12em] mt-[-0.12em] h-[0.26em] w-[0.26em] shrink-0 rounded-full bg-saint" />
    </span>
  );
}
