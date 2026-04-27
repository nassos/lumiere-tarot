"use client";

import type { ReactNode } from "react";

type Size = "md" | "lg";

type Props = {
  front: ReactNode;
  back: ReactNode;
  flipped: boolean;
  size?: Size;
  className?: string;
};

const DIM: Record<Size, string> = {
  md: "h-44 w-28",
  lg: "h-56 w-36",
};

export function CardFlipper({
  front,
  back,
  flipped,
  size = "md",
  className = "",
}: Props) {
  return (
    <div className={`${DIM[size]} lumiere-perspective relative shrink-0 ${className}`}>
      <div className="lumiere-card-flipper" data-flipped={flipped ? "true" : "false"}>
        <div className="lumiere-card-face lumiere-card-face--front">{front}</div>
        <div className="lumiere-card-face lumiere-card-face--back">{back}</div>
      </div>
    </div>
  );
}
