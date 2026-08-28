"use client";
import React, { useRef, useEffect, useState, useCallback } from "react";

interface AutoFitTextProps {
  text: string;
  className?: string;
  minFontSize?: number;
  maxFontSize?: number;
  style?: React.CSSProperties;
}

/**
 * AutoFitText — professional shrink-to-fit text component.
 *
 * Strategy:
 *  1. Start at maxFontSize.
 *  2. Measure: does the text fit inside the container?
 *  3. If yes → done. Text fills the space beautifully.
 *  4. If no → binary-search down to minFontSize.
 *  5. If text STILL overflows at minFontSize → stay at minFontSize
 *     and enable smooth scrolling. Never make text unreadably small.
 *  6. ResizeObserver re-runs this on zoom / window resize.
 */
export function AutoFitText({
  text,
  className = "",
  minFontSize = 14,
  maxFontSize = 22,
  style = {},
}: AutoFitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fontSize, setFontSize] = useState(maxFontSize);
  const [needsScroll, setNeedsScroll] = useState(false);
  const rafRef = useRef<number>(0);

  const fitText = useCallback(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    const availableHeight = container.clientHeight;
    if (availableHeight <= 0) return;

    // Temporarily disable scrolling and transition for accurate measurement
    container.style.overflow = "hidden";
    textEl.style.transition = "none";

    // Try max size first
    textEl.style.fontSize = `${maxFontSize}px`;

    if (textEl.scrollHeight <= availableHeight) {
      // Fits at max — perfect, use it
      setFontSize(maxFontSize);
      setNeedsScroll(false);
      textEl.style.transition = "";
      return;
    }

    // Binary search for best fit between min and max
    let lo = minFontSize;
    let hi = maxFontSize;
    let bestSize = minFontSize;

    for (let i = 0; i < 10; i++) {
      const mid = Math.round(((lo + hi) / 2) * 2) / 2; // round to 0.5px
      textEl.style.fontSize = `${mid}px`;

      if (textEl.scrollHeight <= availableHeight) {
        bestSize = mid;
        lo = mid + 0.5;
      } else {
        hi = mid - 0.5;
      }

      if (lo > hi) break;
    }

    // Check if even minFontSize overflows → enable scroll
    textEl.style.fontSize = `${bestSize}px`;
    const overflows = textEl.scrollHeight > availableHeight;

    setFontSize(bestSize);
    setNeedsScroll(overflows);
    textEl.style.transition = "";
  }, [minFontSize, maxFontSize]);

  // Re-fit on text change
  useEffect(() => {
    const id = requestAnimationFrame(() => fitText());
    return () => cancelAnimationFrame(id);
  }, [text, fitText]);

  // Re-fit on container resize (handles zoom, window resize)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => fitText());
    });

    ro.observe(container);
    return () => ro.disconnect();
  }, [fitText]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${needsScroll ? "overflow-y-auto hide-scrollbar" : "overflow-hidden"}`}
    >
      <p
        ref={textRef}
        className={className}
        style={{
          fontSize: `${fontSize}px`,
          lineHeight: 1.75,
          transition: "font-size 0.2s ease-out",
          ...style,
        }}
      >
        {text}
      </p>
    </div>
  );
}
