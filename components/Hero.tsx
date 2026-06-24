"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax on image
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Overlay darkens on scroll
      gsap.to(overlayRef.current, {
        opacity: 0.7,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Content fade on scroll
      gsap.to(contentRef.current, {
        yPercent: 50,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "60% top",
          scrub: 0.3,
        },
      });

      // Entry animations
      const tl = gsap.timeline({ delay: 0.8 });

      tl.fromTo(
        ".hero-badge",
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }
      )
        .fromTo(
          ".hero-title",
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-subtitle",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-cta",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.3"
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          "-=0.1"
        );

      // Bounce animation for scroll indicator
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        duration: 1.5,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-screen min-h-[600px] w-full overflow-hidden"
    >
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0 w-full h-[130%] -top-[0%]">
        <img
          src="/images/hero.png"
          alt="Om Tasty Bites Store"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60 opacity-100"
      />

      {/* Warm orange accent gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-900/25 via-transparent to-transparent" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs md:text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          Fresh Snacks, Daily Delight
        </div>

        <h1 className="hero-title font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight max-w-4xl">
          Om
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-orange-300 to-yellow-400">
            Tasty Bites
          </span>
        </h1>

        <p className="hero-subtitle mt-6 text-lg md:text-xl text-white/75 max-w-lg font-light leading-relaxed">
          Your favorite neighbourhood convenience store at Ramgarh Modh, Jaipur.
          Fresh samosas, kachori, namkeen &amp; sweets — made with love, served with a smile.
        </p>

        <div className="hero-cta flex items-center gap-4 mt-10">
          <a
            href="#specialties"
            className="px-8 py-3.5 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-orange-600/30 hover:shadow-orange-500/40 hover:scale-105 no-underline"
          >
            Explore Our Menu
          </a>
          <a
            href="#about"
            className="px-8 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white font-medium text-sm hover:bg-white/20 transition-all duration-300 no-underline"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-0"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-white/40"
        >
          <path
            d="M7 13l5 5 5-5M7 7l5 5 5-5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
