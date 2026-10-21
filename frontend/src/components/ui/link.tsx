import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import React from "react";

export interface LinkProps extends Omit<NextLinkProps, "href"> {
  href?: string;
  to?: string;
  children?: React.ReactNode;
  className?: string;
  activeProps?: { className?: string };
  target?: string;
  rel?: string;
  [key: string]: any;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, to, activeProps: _activeProps, ...props },
  ref,
) {
  const destination = href || to || "/";
  return <NextLink ref={ref} href={destination} {...props} />;
});

export default Link;
