"use client";

import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://s3-media0.fl.yelpcdn.com/bphoto/uj6B19DZFUeMaBaONjt2MA/348s.jpg"
          alt="Sparkling clean car at Cow Harbor Car Wash"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(30,58,95,0.92) 0%, rgba(30,58,95,0.75) 50%, rgba(0,174,239,0.4) 100%)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-white text-sm font-medium">Northport&apos;s #1 Rated Car Wash</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Your Car Deserves{" "}
            <span style={{ color: "#00AEEF" }}>the Best.</span>
          </h1>

          <p className="text-xl text-white/85 leading-relaxed mb-10 max-w-2xl">
            Cow Harbor Car Wash has been Northport&apos;s trusted neighborhood car wash since 2005. From a quick exterior shine to a full showroom detail — we treat every vehicle like our own.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold text-lg rounded-full shadow-xl transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#00AEEF" }}
            >
              View Our Packages
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 backdrop-blur-sm border border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/25 transition-all duration-200"
            >
              Book an Appointment
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-white">20+</div>
              <div className="text-white/70 text-sm mt-1">Years Serving<br />Northport</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-4xl font-extrabold text-white">50K+</div>
              <div className="text-white/70 text-sm mt-1">Happy Cars<br />Washed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-white">5★</div>
              <div className="text-white/70 text-sm mt-1">Average<br />Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/60 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-white/30 rounded-full" />
      </div>
    </section>
  );
}
