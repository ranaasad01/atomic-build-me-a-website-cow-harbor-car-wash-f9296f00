"use client";

import Link from "next/link";
import { navLinks, hours } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, Globe as Facebook, MessageCircle as Twitter, Camera as Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#1E3A5F" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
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
                <span className="font-bold text-lg leading-tight block">Cow Harbor</span>
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#00AEEF" }}>
                  Car Wash
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Northport&apos;s trusted car wash since 2005. Serving our community with pride, quality, and a commitment to excellence.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AEEF] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AEEF] transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00AEEF] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#00AEEF] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white flex items-center gap-2">
              <Clock size={16} style={{ color: "#00AEEF" }} />
              Hours of Operation
            </h3>
            <ul className="space-y-2">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between text-sm">
                  <span className="text-white/70">{h.day}</span>
                  <span className="text-white font-medium">
                    {h.open} – {h.close}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "#00AEEF" }} />
                <span className="text-white/70 text-sm">
                  25 Woodbine Ave<br />
                  Northport, NY 11768
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0" style={{ color: "#00AEEF" }} />
                <a href="tel:+16315551234" className="text-white/70 hover:text-[#00AEEF] text-sm transition-colors">
                  (631) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0" style={{ color: "#00AEEF" }} />
                <a href="mailto:info@cowharborcarwash.com" className="text-white/70 hover:text-[#00AEEF] text-sm transition-colors">
                  info@cowharborcarwash.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {currentYear} Cow Harbor Car Wash. All rights reserved.
          </p>
          <p className="text-white/50 text-sm">
            Proudly serving Northport &amp; surrounding communities since 2005.
          </p>
        </div>
      </div>
    </footer>
  );
}
