"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const specialties = [
  {
    name: "Samosa",
    description: "Crispy golden samosas stuffed with spiced aloo, served with hari & meethi chutney.",
    image: "/images/samosa.png",
    price: "₹15",
    tag: "Bestseller",
  },
  {
    name: "Pyaaz Kachori",
    description: "Traditional Rajasthani onion kachori, deep fried to perfection. Crunchy & spicy!",
    image: "/images/kachori.png",
    price: "₹20",
    tag: "Signature",
  },
  {
    name: "Namkeen & Mixture",
    description: "Homemade bhujia, sev, chivda & special mixture — fresh and crunchy, always!",
    image: "/images/namkeen.png",
    price: "₹60/250g",
    tag: "Daily Fresh",
  },
  {
    name: "Mithai & Sweets",
    description: "Gulab jamun, rasgulla, kaju katli, ladoo — pure desi ghee sweets for every occasion.",
    image: "/images/pastry.png",
    price: "₹300/kg",
    tag: "Special",
  },
];

export default function Specialties() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Section title
      gsap.fromTo(
        ".spec-title > *",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".spec-title",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger in
      gsap.fromTo(
        ".spec-card",
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".spec-grid",
            start: "top 80%",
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
      id="specialties"
      className="relative py-24 md:py-32 bg-white dark:bg-neutral-900 overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-orange-100/50 dark:bg-orange-900/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-yellow-100/50 dark:bg-yellow-900/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Title */}
        <div className="spec-title text-center mb-16">
          <span className="text-orange-600 dark:text-orange-400 font-medium text-sm tracking-widest uppercase">
            Hamare Specials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mt-3 leading-tight">
            Our Menu
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-md mx-auto">
            Made fresh every day with pure desi ghee and the finest spices. Taste the difference!
          </p>
        </div>

        {/* Grid */}
        <div className="spec-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((item, i) => (
            <div
              key={i}
              className="spec-card group relative rounded-2xl bg-[#fdf8f3] dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-700/50 overflow-hidden hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Tag */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md text-xs font-semibold text-orange-700 dark:text-orange-400 border border-orange-200/50 dark:border-orange-700/30">
                  {item.tag}
                </span>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white">
                    {item.name}
                  </h3>
                  <span className="text-orange-700 dark:text-orange-400 font-bold text-lg shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
