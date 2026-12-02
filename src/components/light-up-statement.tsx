"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

type LightUpStatementProps = {
  opening: string;
  emphasis: string;
  closing: string;
};

export function LightUpStatement({ opening, emphasis, closing }: LightUpStatementProps) {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const text = [opening, emphasis, closing].join(" ");
  const words = text.split(/\s+/);
  const emphasisStart = opening.split(/\s+/).length;
  const emphasisEnd = emphasisStart + emphasis.split(/\s+/).length;

  useEffect(() => {
    const statement = paragraph.current;
    if (!statement || statement.hasAttribute("data-lit")) return;

    if (!("IntersectionObserver" in window)) {
      statement.dataset.lit = "";
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) return;
      statement.dataset.lit = "";
      observer.disconnect();
    }, { threshold: 0.2 });

    observer.observe(statement);
    return () => observer.disconnect();
  }, []);

  return (
    <p className="why-statement" ref={paragraph}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const Word = index >= emphasisStart && index < emphasisEnd ? "strong" : "span";
          return (
            <Fragment key={index}>
              {index > 0 && " "}
              <Word className="why-statement-word" style={{ "--word-delay": `${index * 120}ms` } as CSSProperties}>
                {word}
              </Word>
            </Fragment>
          );
        })}
      </span>
    </p>
  );
}
