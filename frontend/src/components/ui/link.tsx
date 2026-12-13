import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import React from "react";

export interface LinkProps extends Omit<NextLinkProps, "href"> {
  href?: string;
  to?: string;
  params?: Record<string, any>;
  children?: React.ReactNode;
  className?: string;
  activeProps?: { className?: string };
  target?: string;
  rel?: string;
  [key: string]: any;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, to, params, activeProps: _activeProps, ...props },
  ref,
) {
  let destination = href || to || "/";
  if (params && typeof destination === "string") {
    for (const [key, val] of Object.entries(params)) {
      destination = destination
        .replace(`$${key}`, encodeURIComponent(String(val)))
        .replace(`[${key}]`, encodeURIComponent(String(val)));
    }
  }
  return <NextLink ref={ref} href={destination} {...props} />;
});

export default Link;
