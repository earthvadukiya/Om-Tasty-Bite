"use client";

import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafCallbackRef = useRef<((time: number) => void) | null>(null);

  const rafCallback = useCallback((time: number) => {
    lenisRef.current?.raf(time * 1000);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t: number) => {
        // Custom smooth easing — buttery deceleration
        return t === 1 ? 1 : 1 - Math.pow(2, -12 * t);
      },
      touchMultiplier: 1.5,
      infinite: false,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
    });

    lenisRef.current = lenis;
    rafCallbackRef.current = rafCallback;

    // Sync Lenis scroll position with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Use GSAP ticker (synced to requestAnimationFrame) to drive Lenis
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Handle anchor link clicks — intercept and use Lenis for smooth navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href !== "#") {
          const el = document.querySelector(href);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el as HTMLElement, {
              offset: -80,
              duration: 2,
              easing: (t: number) => {
                // Smooth ease-in-out for anchor clicks
                return t < 0.5
                  ? 4 * t * t * t
                  : 1 - Math.pow(-2 * t + 2, 3) / 2;
              },
            });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [rafCallback]);

  return <>{children}</>;
}
