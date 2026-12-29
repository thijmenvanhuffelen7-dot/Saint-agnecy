import type { ShopKey } from "@/lib/retention";

// Getekende producten, zodat de voorbeeldmails geen echte merken of nepfoto's tonen.
function Product({ shop, variant }: { shop: ShopKey; variant: number }) {
  if (shop === "koffie")
    return variant === 2 ? (
      <g>
        <path d="M108 74h104l-10 74a18 18 0 0 1-18 15h-48a18 18 0 0 1-18-15z" fill="var(--m-c)" />
        <path d="M210 92h16a22 22 0 0 1 0 44h-22" fill="none" stroke="var(--m-c)" strokeWidth="13" />
        <ellipse cx="160" cy="76" rx="52" ry="12" fill="#3a2115" />
        <rect x="84" y="170" width="152" height="11" rx="5.5" fill="var(--m-b)" />
      </g>
    ) : (
      <g transform={variant === 3 ? "translate(0 8)" : undefined}>
        <path d="M112 36h96l8 22v118a10 10 0 0 1-10 10h-92a10 10 0 0 1-10-10V58z" fill="var(--m-b)" />
        <path d="M112 36h96l8 22H104z" fill="var(--m-c)" />
        <rect x="120" y="82" width="80" height="66" fill="var(--m-c)" />
        <ellipse cx="160" cy="115" rx="15" ry="22" fill="var(--m-b)" transform="rotate(28 160 115)" />
        <path d="M151 97c14 9-1 22 17 36" stroke="var(--m-c)" strokeWidth="4" fill="none" />
        {variant === 1 && <path d="M62 128h36M62 148h36M62 168h36" stroke="var(--m-c)" strokeWidth="9" strokeLinecap="round" />}
        {variant === 4 && [70, 250].map((x) => <ellipse key={x} cx={x} cy="160" rx="13" ry="19" fill="var(--m-b)" transform={`rotate(${x} ${x} 160)`} />)}
      </g>
    );
  if (shop === "huid")
    return (
      <g>
        <rect x="124" y="86" width="72" height="100" rx="12" fill="var(--m-b)" />
        <rect x="124" y={variant === 3 ? 160 : 106} width="72" height={variant === 3 ? 26 : 80} rx="12" fill="var(--m-d)" />
        <rect x="136" y="118" width="48" height="42" rx="3" fill="var(--m-c)" />
        <rect x="140" y="64" width="40" height="24" rx="3" fill="var(--m-c)" />
        <path d="M148 64V42a12 12 0 0 1 24 0v22z" fill="var(--m-b)" />
        {(variant === 0 || variant === 4) && <><rect x="212" y="116" width="58" height="70" rx="9" fill="var(--m-c)" /><rect x="212" y="102" width="58" height="22" rx="6" fill="var(--m-b)" /></>}
        {variant === 2 && <path d="M80 98c18 26 25 36 25 49a25 25 0 0 1-50 0c0-13 7-23 25-49z" fill="var(--m-c)" />}
      </g>
    );
  return variant === 3 ? (
    <g>
      <path d="M112 34h96l12 152h-46l-14-104-14 104h-46z" fill="var(--m-b)" />
      <path d="M112 34h96l2 18H110z" fill="var(--m-c)" />
    </g>
  ) : (
    <g>
      <path d="M130 38c14 14 46 14 60 0l34 16 34 108-32 12-18-52v66H112v-66l-18 52-32-12L96 54z" fill="var(--m-b)" />
      <path d="M130 38c14 14 46 14 60 0l9 5c-17 24-61 24-78 0z" fill="var(--m-c)" />
      <rect x="112" y="174" width="96" height="14" fill="var(--m-c)" />
      {variant !== 1 && <path d="M112 112h96M112 130h96" stroke="var(--m-c)" strokeWidth="8" />}
    </g>
  );
}

export default function Mail({
  shop,
  variant,
  from,
  title,
  body,
  btn,
}: {
  shop: ShopKey;
  variant: number;
  from: string;
  title: string;
  body: string;
  btn: string;
}) {
  return (
    <div className={`xmail ${shop} v${variant}`} data-ui>
      <p className="xmail-from">{from}</p>
      <svg viewBox="0 0 320 200" aria-hidden preserveAspectRatio="xMidYMax slice">
        <Product shop={shop} variant={variant} />
      </svg>
      <div className="xmail-txt">
        <p className="xmail-title">{title}</p>
        <p>{body}</p>
        <span className="xmail-btn">{btn}</span>
      </div>
    </div>
  );
}
