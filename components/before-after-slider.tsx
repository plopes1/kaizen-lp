"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  className?: string;
  beforeLabel?: string;
  afterLabel?: string;
  imageScale?: number;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  className = "",
  beforeLabel = "ANTES",
  afterLabel = "DEPOIS",
  imageScale = 1,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateWidth = () => {
      setContainerWidth(container.getBoundingClientRect().width);
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (event: React.PointerEvent) => {
    event.preventDefault();
    event.stopPropagation();
    isDragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    if (!isDragging.current) return;
    event.preventDefault();
    updatePosition(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    isDragging.current = false;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const imageWidth = containerWidth || undefined;

  return (
    <div
      ref={containerRef}
      className={`relative aspect-4/5 w-full overflow-hidden rounded-xl sm:rounded-2xl ${className || "bg-[#B2C1C8]"}`}
    >
      <div
        className="absolute inset-0 origin-center"
        style={{ transform: `scale(${imageScale})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterSrc}
          alt={`${alt} — depois`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
        />

        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={`${alt} — antes`}
            draggable={false}
            className="pointer-events-none absolute left-0 top-0 h-full max-w-none select-none object-cover object-center"
            style={{ width: imageWidth }}
          />
        </div>
      </div>

      <span className="pointer-events-none absolute left-2 top-2 z-2 text-[9px] font-normal tracking-[0.12em] text-white/90 sm:left-4 sm:top-4 sm:text-[11px]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-2 top-2 z-2 text-[9px] font-normal tracking-[0.12em] text-white/90 sm:right-4 sm:top-4 sm:text-[11px]">
        {afterLabel}
      </span>

      <div
        className="absolute inset-y-0 z-3 w-10 -translate-x-1/2 touch-none sm:w-12"
        style={{ left: `${position}%` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white" />

        <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white shadow-md sm:h-9 sm:w-9">
          <ChevronsLeftRight
            className="h-3.5 w-3.5 text-gray-700 sm:h-4 sm:w-4"
            strokeWidth={1.75}
          />
        </div>
      </div>
    </div>
  );
}
