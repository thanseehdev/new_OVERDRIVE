import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled
          ? "bg-background/80 backdrop-blur-md border-white/5 py-4"
          : "bg-transparent border-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* LOGO */}
        <a href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/new-NOD.png"
            alt="Logo"
            className="h-12 md:h-14 w-auto object-contain"
          />
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs text-gray-400 hover:text-white uppercase tracking-[0.15em] transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            className="px-6 py-2.5 bg-white/5 border border-white/10 text-white text-xs uppercase tracking-[0.15em] hover:border-accent-500 transition"
          >
            Get in Touch
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU (OPTIMIZED - NO AnimatePresence) */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 flex flex-col items-center justify-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-bebas text-4xl text-white hover:text-accent-500 transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-6 px-8 py-4 bg-accent-500 text-white uppercase tracking-[0.2em]"
          >
            Get in Touch
          </a>
        </div>
      )}
    </nav>
  );
}
