import type { AnchorHTMLAttributes } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function Link(props: LinkProps) {
  const { href } = props;
  const pathEnd = href.search(/[?#]/);
  const pathname = pathEnd === -1 ? href : href.slice(0, pathEnd);
  const suffix = pathEnd === -1 ? "" : href.slice(pathEnd);
  const staticHref =
    pathname.startsWith("/") && pathname !== "/" && !pathname.endsWith("/")
      ? `${pathname}/${suffix}`
      : href;

  return <a {...props} href={staticHref} />;
}
