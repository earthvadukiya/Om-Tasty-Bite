"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SocialCards, { CardItem } from "./SocialCards";

gsap.registerPlugin(ScrollTrigger);

const galleryCards: CardItem[] = [
  { imgUrl: "/images/samosa.png", alt: "Fresh hot samosas" },
  { imgUrl: "/images/gallery2.png", alt: "Preparing snacks" },
  { imgUrl: "/images/kachori.png", alt: "Rajasthani kachori" },
  { imgUrl: "/images/gallery4.png", alt: "Om Tasty Bites store" },
  { imgUrl: "/images/namkeen.png", alt: "Assorted namkeen" },
  { imgUrl: "/images/gallery6.png", alt: "Fresh baked goods" },
  { imgUrl: "/images/gallery7.png", alt: "Breakfast spread" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-title > *",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".gallery-title",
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
      id="gallery"
      className="relative py-24 md:py-32 bg-[#fdf8f3] dark:bg-neutral-950 overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-60 h-60 rounded-full bg-orange-200/20 dark:bg-orange-800/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-yellow-200/20 dark:bg-yellow-800/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Title */}
        <div className="gallery-title text-center mb-12">
          <span className="text-orange-600 dark:text-orange-400 font-medium text-sm tracking-widest uppercase">
            Sneak Peek
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mt-3 leading-tight">
            Our Gallery
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-md mx-auto">
            A taste of what awaits you at Om Tasty Bites.
          </p>
        </div>

        {/* Fan Cards */}
        <SocialCards cards={galleryCards} />
      </div>
    </section>
  );
}
