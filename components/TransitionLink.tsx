"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useMotion } from "./Providers";

type Props = ComponentProps<typeof Link> & { href: string };

export default function TransitionLink({ href, onClick, ...rest }: Props) {
  const { navigate } = useMotion();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      !href.startsWith("/")
    )
      return;
    e.preventDefault();
    navigate(href);
  };

  return <Link href={href} onClick={handle} {...rest} />;
}
