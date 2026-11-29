import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ExtLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Adds the ↗ mark after the text. */
  arrow?: boolean;
}

// External link that opens in a new tab and says so to screen readers.
export function ExtLink({ href, children, className, arrow = true }: ExtLinkProps) {
  return (
    <a className={cn("link", className)} href={href} target="_blank" rel="noopener noreferrer">
      {arrow ? <span className="ext">{children}</span> : children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
