"use client";

import { cn } from "@/lib/utils";
import React from "react";

export function ScallopedDivider({
  className,
  colorClassName = "text-accent",
  flip = false,
}: {
  className?: string;
  colorClassName?: string;
  flip?: boolean;
}) {
  const id = React.useId();
  return (
    <div
      className={cn("h-8 w-full", className, colorClassName, {
        "transform -scale-y-100": flip,
      })}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <pattern
            id={id}
            patternUnits="userSpaceOnUse"
            width="10"
            height="10"
          >
            <path
              d="M 0 10 C 2.5 0, 7.5 0, 10 10"
              stroke="none"
              fill="currentColor"
            />
          </pattern>
        </defs>
        <rect width="100" height="10" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
