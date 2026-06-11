"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from 'lucide-react';
import { navLinks } from "@/lib/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      style={{ backgroundColor: "#1E3A5F" }}
      className="fixed top-0 left-0 right-0 z-50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
              style={{ backgroundColor: "#00AEEF" }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-6 h-6 text-white"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 17H3a2 2 0 01-2-2v-4a2 2 0 012-2h1l3-5h8l3 5h1a2 2 0 012 2v4a2 2 0 01-2 2h-2" />
                <circle cx="7.5" cy="17.5" r="1.5" />
                <circle cx="16.5" cy="17.5" r="1.5" />
              </svg>
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-tight block">
                Cow Harbor
              </span>
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: "#00AEEF" }}
              >
                Car Wash
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-md text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200"
                style={pathname === link.href ? { color: "#00AEEF", backgroundColor: "rgba(255,255,255,0.1)" } : {}}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 px-5 py-2 text-white text-sm font-semibold rounded-full transition-colors shadow-md"
              style={{ backgroundColor: "#00AEEF" }}
            >
              Book Now
            </Link>
          </nav>

          <button
            className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-1"
          style={{ backgroundColor: "#1E3A5F" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 rounded-md text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              style={pathname === link.href ? { color: "#00AEEF", backgroundColor: "rgba(255,255,255,0.1)" } : {}}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 px-5 py-3 text-white text-sm font-semibold rounded-full text-center transition-colors"
            style={{ backgroundColor: "#00AEEF" }}
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
