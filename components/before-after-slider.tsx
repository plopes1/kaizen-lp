"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  className?: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  className = "",
  beforeLabel = "ANTES",
  afterLabel = "DEPOIS",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (event: React.PointerEvent) => {
    isDragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    isDragging.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const imageClassName =
    "pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center";

  return (
    <div
      ref={containerRef}
      className={`relative aspect-4/5 w-full cursor-ew-resize overflow-hidden rounded-xl bg-[#B2C1C8] touch-none sm:rounded-2xl ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterSrc}
        alt={`${alt} — depois`}
        draggable={false}
        className={imageClassName}
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeSrc}
          alt={`${alt} — antes`}
          draggable={false}
          className={imageClassName}
        />
      </div>

      <span className="pointer-events-none absolute left-2 top-2 z-2 text-[9px] font-normal tracking-[0.12em] text-white/90 sm:left-4 sm:top-4 sm:text-[11px]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-2 top-2 z-2 text-[9px] font-normal tracking-[0.12em] text-white/90 sm:right-4 sm:top-4 sm:text-[11px]">
        {afterLabel}
      </span>

      <div
        className="absolute inset-y-0 z-3 w-px -translate-x-1/2 bg-white"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md sm:h-9 sm:w-9">
          <ChevronsLeftRight
            className="h-3.5 w-3.5 text-gray-700 sm:h-4 sm:w-4"
            strokeWidth={1.75}
          />
        </div>
      </div>
    </div>
  );
}
