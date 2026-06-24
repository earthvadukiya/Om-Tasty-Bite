"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!preloaderRef.current || !textRef.current || !progressRef.current || !counterRef.current) return;

    const tl = gsap.timeline();

    // Animate progress bar and counter
    tl.to(progressRef.current, {
      width: "100%",
      duration: 2,
      ease: "power2.inOut",
      onUpdate: function () {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.round(this.progress() * 100)}%`;
        }
      },
    })
      .to(textRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(preloaderRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: () => setIsLoading(false),
      }, "-=0.2");

    // Text shimmer
    gsap.fromTo(
      ".preloader-name",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.2 }
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-neutral-950"
    >
      <div ref={textRef} className="flex flex-col items-center gap-6">
        <span className="text-3xl">🕉️</span>
        <h2 className="preloader-name font-serif text-3xl md:text-4xl font-bold text-white tracking-tight">
          Om <span className="text-orange-400">Tasty Bites</span>
        </h2>

        {/* Progress bar */}
        <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mt-2">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full"
            style={{ width: 0 }}
          />
        </div>

        <span
          ref={counterRef}
          className="text-xs text-white/40 font-mono tracking-widest"
        >
          0%
        </span>
      </div>
    </div>
  );
}
