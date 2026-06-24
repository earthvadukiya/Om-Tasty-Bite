"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navLinksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!headerRef.current || !logoRef.current || !navLinksRef.current) return;

    gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo(
      logoRef.current,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.5 }
    );

    const links = navLinksRef.current.querySelectorAll("a");
    gsap.fromTo(
      links,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        delay: 0.6,
      }
    );
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#specialties" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit Us", href: "#visit" },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl shadow-[0_1px_30px_rgba(0,0,0,0.08)] border-b border-white/20 dark:border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            ref={logoRef}
            href="#home"
            className="flex items-center gap-2.5 no-underline group"
          >
            <span className="text-2xl">🕉️</span>
            <span
              className={`font-serif text-xl md:text-2xl font-semibold tracking-tight transition-colors duration-300 ${
                scrolled
                  ? "text-orange-900 dark:text-orange-100"
                  : "text-white drop-shadow-lg"
              }`}
            >
              Om
              <span className="text-orange-500 dark:text-orange-400"> Tasty Bites</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div ref={navLinksRef} className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 no-underline hover:bg-orange-500/10 ${
                  scrolled
                    ? "text-neutral-700 dark:text-neutral-300 hover:text-orange-700 dark:hover:text-orange-400"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#visit"
              className={`ml-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 no-underline ${
                scrolled
                  ? "bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-500/20"
                  : "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
              }`}
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden flex flex-col gap-1.5 p-2 rounded-lg transition-colors ${
              scrolled ? "text-neutral-800 dark:text-white" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              } ${scrolled ? "bg-neutral-800 dark:bg-white" : "bg-white"}`}
            />
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              } ${scrolled ? "bg-neutral-800 dark:bg-white" : "bg-white"}`}
            />
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              } ${scrolled ? "bg-neutral-800 dark:bg-white" : "bg-white"}`}
            />
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            menuOpen ? "max-h-80 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium no-underline transition-all ${
                  scrolled
                    ? "text-neutral-700 dark:text-neutral-300 hover:bg-orange-50 dark:hover:bg-neutral-800"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
