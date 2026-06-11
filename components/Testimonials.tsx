"use client";

import { Star } from 'lucide-react';
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24" style={{ backgroundColor: "#F5F5F5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Customer Reviews
          </span>
          <h2 className="text-4xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
            What Our Neighbors Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Don&apos;t just take our word for it — hear from the thousands of satisfied customers who trust Cow Harbor Car Wash.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <div className="font-bold text-sm" style={{ color: "#1E3A5F" }}>
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500">{t.location}</div>
                </div>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(0,174,239,0.1)", color: "#00AEEF" }}
                >
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-sm">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-bold" style={{ color: "#1E3A5F" }}>5.0</span>
            <span className="text-gray-500 text-sm">based on 400+ Google reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
