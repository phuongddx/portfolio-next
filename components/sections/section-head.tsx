import type { ReactNode } from "react";

interface SectionHeadProps {
  id: string;
  title: string;
  /** Section number, or one per reading when it differs. */
  num: string | { ios: string; ai: string };
  aside?: ReactNode;
}

export function SectionHead({ id, title, num, aside }: SectionHeadProps) {
  return (
    <div className="sec-head">
      <div>
        {typeof num === "string" ? (
          <span className="label sec-num">{num}</span>
        ) : (
          <>
            <span className="label sec-num" data-only="ios">
              {num.ios}
            </span>
            <span className="label sec-num" data-only="ai">
              {num.ai}
            </span>
          </>
        )}
        <h2 id={id}>{title}</h2>
      </div>
      {aside}
    </div>
  );
}
