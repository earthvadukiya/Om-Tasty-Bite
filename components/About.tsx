"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Image reveal
      gsap.fromTo(
        ".about-image-wrapper",
        { clipPath: "inset(100% 0 0 0)", opacity: 0 },
        {
          clipPath: "inset(0% 0 0 0)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".about-image-wrapper",
            start: "top 80%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Text elements stagger
      gsap.fromTo(
        ".about-text > *",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".about-text",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Stats counter
      gsap.fromTo(
        ".about-stat",
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.5)",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 bg-[#fdf8f3] dark:bg-neutral-950 overflow-hidden"
    >
      {/* Decorative grain texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20600%22%3E%3Cfilter%20id%3D%22a%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.65%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23a)%22%2F%3E%3C%2Fsvg%3E')]" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="about-image-wrapper relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img
              src="/images/about.png"
              alt="Inside Om Tasty Bites store"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 to-transparent" />
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border border-white/30 dark:border-white/10">
              <p className="text-sm font-medium text-orange-800 dark:text-orange-300">
                🕐 Fresh samosas &amp; kachori ready from 7 AM every morning
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="about-text flex flex-col gap-5">
            <span className="text-orange-600 dark:text-orange-400 font-medium text-sm tracking-widest uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white leading-tight">
              Serving Jaipur&apos;s
              <br />
              <span className="text-orange-700 dark:text-orange-400">Favourite Snacks</span>
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
              What started as a small snack counter at Ramgarh Modh has become
              the go-to spot for the entire neighbourhood. Every morning, our 
              kitchen comes alive — frying crispy samosas, stuffing spicy kachoris,
              and mixing fresh namkeen, just the way Jaipur loves it.
            </p>
            <p className="text-neutral-500 dark:text-neutral-500 leading-relaxed">
              At Om Tasty Bites, we believe that great taste doesn&apos;t need fancy packaging.
              Pure desi ghee, handpicked spices, and recipes passed down from our elders —
              that&apos;s the secret behind every bite. Come hungry, leave happy!
            </p>

            {/* Stats */}
            <div className="about-stats grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <div className="about-stat text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-orange-700 dark:text-orange-400">
                  15+
                </p>
                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wide">
                  Years
                </p>
              </div>
              <div className="about-stat text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-orange-700 dark:text-orange-400">
                  40+
                </p>
                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wide">
                  Items
                </p>
              </div>
              <div className="about-stat text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-orange-700 dark:text-orange-400">
                  5K+
                </p>
                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wide">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
