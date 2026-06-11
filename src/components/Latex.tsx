"use client";

import React, { useEffect, useRef } from "react";
import katex from "katex";

interface LatexProps {
  math: string;
  display?: boolean;
  className?: string;
}

export default function Latex({ math, display = false, className = "" }: LatexProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(math, ref.current, {
          displayMode: display,
          throwOnError: false,
          trust: true,
          strict: false,
        });
      } catch {
        if (ref.current) ref.current.textContent = math;
      }
    }
  }, [math, display]);

  return <span ref={ref} className={className} />;
}
