"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { hours } from "@/lib/data";

export default function ContactSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              Find Us
            </span>
            <h2 className="text-4xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
              Visit Cow Harbor Car Wash
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Conveniently located in the heart of Northport, NY. Drop in anytime during our business hours — no appointment needed for most services.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(0,174,239,0.1)" }}
                >
                  <MapPin size={20} style={{ color: "#00AEEF" }} />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-0.5" style={{ color: "#1E3A5F" }}>
                    Address
                  </div>
                  <div className="text-gray-600 text-sm">
                    25 Woodbine Ave, Northport, NY 11768
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(0,174,239,0.1)" }}
                >
                  <Phone size={20} style={{ color: "#00AEEF" }} />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-0.5" style={{ color: "#1E3A5F" }}>
                    Phone
                  </div>
                  <a
                    href="tel:+16315551234"
                    className="text-gray-600 text-sm hover:text-[#00AEEF] transition-colors"
                  >
                    (631) 555-1234
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(0,174,239,0.1)" }}
                >
                  <Mail size={20} style={{ color: "#00AEEF" }} />
                </div>
                <div>
                  <div className="font-semibold text-sm mb-0.5" style={{ color: "#1E3A5F" }}>
                    Email
                  </div>
                  <a
                    href="mailto:info@cowharborcarwash.com"
                    className="text-gray-600 text-sm hover:text-[#00AEEF] transition-colors"
                  >
                    info@cowharborcarwash.com
                  </a>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "#00AEEF" }}
            >
              Get Directions &amp; Book
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right: Hours */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "#F5F5F5" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Clock size={22} style={{ color: "#00AEEF" }} />
              <h3 className="text-xl font-bold" style={{ color: "#1E3A5F" }}>
                Hours of Operation
              </h3>
            </div>
            <ul className="space-y-3">
              {hours.map((h) => {
                const isWeekend = h.day === "Saturday" || h.day === "Sunday";
                return (
                  <li
                    key={h.day}
                    className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0"
                  >
                    <span
                      className="font-medium text-sm"
                      style={{ color: isWeekend ? "#00AEEF" : "#1E3A5F" }}
                    >
                      {h.day}
                    </span>
                    <span className="text-gray-600 text-sm">
                      {h.open} – {h.close}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div
              className="mt-6 p-4 rounded-xl text-sm"
              style={{ backgroundColor: "rgba(0,174,239,0.1)", color: "#1E3A5F" }}
            >
              <strong>Walk-ins welcome!</strong> Full Detail services require an appointment. Call us or use our online booking form.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
