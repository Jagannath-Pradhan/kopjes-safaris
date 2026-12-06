"use client";

import { useEffect, useRef } from "react";
import SafeImage from "./SafeImage";

export default function Parallax({
  src,
  alt = "",
  speed = 0.12,
  priority = false,
  sizes = "100vw",
  overlay = "bg-night/50",
  className = "",
  children,
}) {
  const wrapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = wrapRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const limit = rect.height * 0.25;
      const raw = (rect.top + rect.height / 2 - vh / 2) * speed;
      const offset = Math.max(-limit, Math.min(limit, raw));
      layerRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={wrapRef} className={`relative isolate overflow-hidden bg-night ${className}`}>
      <div ref={layerRef} className="absolute inset-x-0 -top-1/4 -bottom-1/4 -z-10 will-change-transform">
        <SafeImage src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      <div className={`absolute inset-0 -z-10 ${overlay}`} />
      {children}
    </div>
  );
}
