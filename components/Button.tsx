import type { ReactNode } from "react";
import Magnetic from "./Magnetic";
import TransitionLink from "./TransitionLink";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "light" | "dark" | "outline";
  className?: string;
};

const styles = {
  light: "bg-bone text-ink",
  dark: "bg-ink text-bone",
  outline: "border border-bone/30 text-bone hover:border-bone",
};

export default function Button({ href, children, variant = "light", className = "" }: Props) {
  const external = !href.startsWith("/");
  const cls = `group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-500 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="relative z-10 h-2 w-2 rounded-full bg-saint transition-transform duration-500 group-hover:scale-150"
      />
    </>
  );
  return (
    <Magnetic>
      {external ? (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {inner}
        </a>
      ) : (
        <TransitionLink href={href} className={cls}>
          {inner}
        </TransitionLink>
      )}
    </Magnetic>
  );
}
