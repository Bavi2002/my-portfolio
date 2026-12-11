"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Products", href: "#saas" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 nav-glass md:bg-transparent md:backdrop-blur-none md:border-b-0" : "py-5 sm:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-sans text-xl sm:text-2xl font-extrabold text-ink tracking-tight"
          style={{ letterSpacing: "-0.04em" }}
        >
          BAVI<span className="text-lime">.</span>
        </a>

        {/* Desktop/Laptop links pill */}
        <nav
          className={`hidden md:flex items-center gap-1 px-2 py-2 rounded-full transition-all duration-500 ${
            scrolled ? "nav-glass shadow-lg" : "bg-transparent"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 rounded-full font-body text-sm text-muted hover:text-ink hover:bg-warm transition-all duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right CTA (visible on mobile & desktop) */}
        <a
          href="https://wa.me/94774840116"
          target="_blank"
          rel="noopener noreferrer"
          className="mag-btn text-xs sm:text-sm !px-4 !py-2.5 sm:!px-[22px] sm:!py-[10px]"
        >
          Let&apos;s Talk
          <svg
            className="arrow"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      </div>
    </header>
  );
}
