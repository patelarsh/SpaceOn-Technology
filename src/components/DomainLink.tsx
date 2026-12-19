import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { isExternalHref } from "@/lib/verifyHost";

type DomainLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

/**
 * Uses Next.js client navigation for same-origin paths and a native anchor tag
 * for cross-domain URLs between spaceon.in and verify-certificate.spaceon.in.
 */
export default function DomainLink({ href, children, ...props }: DomainLinkProps) {
  if (isExternalHref(href)) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
