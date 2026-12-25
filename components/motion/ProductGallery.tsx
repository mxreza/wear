"use client";

import { useEffect, useRef, useState } from "react";
import type { ProductImage } from "@/content/site";
import { faDigits } from "@/lib/fa";
import Media from "../Media";

/**
 * Desktop (≥1024px): full-width cover + pairs editorial grid.
 * Mobile/Tablet (<1024px): horizontal scroll-snap slider with dot indicators
 * and slide counter so the title and description appear immediately below.
 */
export default function ProductGallery({
  images,
  label,
}: {
  images: ProductImage[];
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = images.length;

  useEffect(() => {
    const el = trackRef.current;
    if (!el || count <= 1) return;
    const onScroll = () => {
      const w = el.clientWidth;
      if (!w) return;
      // RTL scrollLeft is negative or 0 in modern browsers; abs handles both RTL/LTR cleanly.
      const idx = Math.round(Math.abs(el.scrollLeft) / w);
      setActive(Math.max(0, Math.min(count - 1, idx)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(count - 1, index));
    setActive(clamped);
    // In RTL, slide N sits at negative offset in Chrome/Safari/Firefox
    const isRtl = getComputedStyle(el).direction === "rtl";
    el.scrollTo({
      left: (isRtl ? -1 : 1) * clamped * el.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="product-gallery-wrap">
      <div ref={trackRef} className="product-gallery" aria-label={label}>
        {images.map((img, i, all) => (
          <div
            key={img.src}
            className={i === 0 ? "product-shot" : "product-shot rv"}
            data-reveal={i === 0 ? undefined : true}
          >
            <Media
              src={img.src}
              label={img.label}
              ratio={i === 0 ? "4 / 5" : i === all.length - 1 && i % 2 === 1 ? "3 / 2" : "4 / 5"}
              priority={i === 0}
              parallax={i > 0 && !img.contain}
              contain={img.contain}
            />
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="pg-controls" aria-label="کنترل اسلایدر تصاویر">
          <span className="pg-counter" aria-live="polite">
            {faDigits(active + 1)} / {faDigits(count)}
          </span>
          <div className="pg-dots" role="tablist" aria-label="انتخاب عکس">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`تصویر ${faDigits(i + 1)}: ${img.label}`}
                className={`pg-dot ${i === active ? "is-active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
