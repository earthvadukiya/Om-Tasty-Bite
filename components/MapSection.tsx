"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Om Tasty Bites — Ramgarh Modh, Jaipur
const BAKERY_LAT = 26.94405;
const BAKERY_LNG = 75.8396;
const BAKERY_ADDRESS = "Om Tasty Bites, Ramgarh Modh, Jaipur, Rajasthan";
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${BAKERY_LAT},${BAKERY_LNG}&destination_place_id=Om+Tasty+Bites+Ramgarh+Modh+Jaipur`;
const MAP_EMBED_URL = `https://www.google.com/maps?q=${BAKERY_LAT},${BAKERY_LNG}&z=15&output=embed`;

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Address",
    value: "Ramgarh Modh, Jaipur, Rajasthan",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "Hours",
    value: "Daily: 7 AM – 10 PM",
  },
];

export default function MapSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".map-title > *",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".map-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".map-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".map-card",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".contact-item",
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".contact-info",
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
      id="visit"
      className="relative py-24 md:py-32 bg-white dark:bg-neutral-900 overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-orange-50/80 dark:bg-orange-900/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Title */}
        <div className="map-title text-center mb-16">
          <span className="text-orange-600 dark:text-orange-400 font-medium text-sm tracking-widest uppercase">
            Miliye Humse
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mt-3 leading-tight">
            Visit Om Tasty Bites
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-md mx-auto">
            Ramgarh Modh, Jaipur — tap the map to get directions directly!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Contact Info */}
          <div className="contact-info flex flex-col gap-5 md:col-span-1">
            {contactInfo.map((item, i) => (
              <div
                key={i}
                className="contact-item flex items-start gap-4 p-4 rounded-xl bg-[#fdf8f3] dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-700/50"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-700 dark:text-orange-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-neutral-400 uppercase tracking-wider font-medium">
                    {item.label}
                  </p>
                  <p className="text-neutral-800 dark:text-neutral-200 font-medium mt-0.5">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            {/* Get Directions CTA */}
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-orange-600/20 hover:shadow-orange-500/30 hover:scale-[1.02] no-underline mt-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="map-card md:col-span-2 relative rounded-2xl overflow-hidden shadow-2xl shadow-black/10 border border-neutral-200 dark:border-neutral-700/50 group">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative aspect-[16/10] cursor-pointer"
            >
              <iframe
                src={MAP_EMBED_URL}
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Om Tasty Bites Location — Ramgarh Modh, Jaipur"
              />
              {/* Click overlay with hover effect */}
              <div className="absolute inset-0 bg-transparent group-hover:bg-orange-600/10 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-90 px-6 py-3 rounded-full bg-orange-600 text-white font-semibold text-sm shadow-xl">
                  📍 Tap for Directions
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
