import { brandPaths } from "@/lib/brands";

const order = ["Shopify", "Klaviyo", "Meta", "Google", "TikTok", "Snapchat", "Pinterest"];

export default function Brands() {
  return (
    <ul className="brands">
      {order.map((name) => (
        <li key={name}>
          {brandPaths[name] && (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={brandPaths[name]} />
            </svg>
          )}
          <span>{name === "Klaviyo" ? "klaviyo" : name}</span>
        </li>
      ))}
    </ul>
  );
}
