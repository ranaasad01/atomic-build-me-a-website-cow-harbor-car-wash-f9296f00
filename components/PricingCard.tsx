"use client";

import Link from "next/link";
import { Check } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: number;
  popular: boolean;
  description: string;
  features: string[];
  cta: string;
}

export default function PricingCard(props: PricingCardProps) {
  const { name, price, popular, description, features, cta } = props;

  return (
    <div
      className="relative rounded-2xl flex flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      style={{
        backgroundColor: popular ? "#1E3A5F" : "#ffffff",
        border: popular ? "2px solid #00AEEF" : "2px solid #e5e7eb",
      }}
    >
      {popular && (
        <div
          className="absolute top-0 left-0 right-0 text-center py-2 text-xs font-bold tracking-widest uppercase text-white"
          style={{ backgroundColor: "#00AEEF" }}
        >
          Most Popular
        </div>
      )}

      <div className="p-8 flex flex-col flex-1" style={{ paddingTop: popular ? "3rem" : "2rem" }}>
        <h3
          className="text-xl font-bold mb-1"
          style={{ color: popular ? "#ffffff" : "#1E3A5F" }}
        >
          {name}
        </h3>
        <p
          className="text-sm mb-6"
          style={{ color: popular ? "rgba(255,255,255,0.7)" : "#6b7280" }}
        >
          {description}
        </p>

        <div className="mb-8">
          <span
            className="text-5xl font-extrabold"
            style={{ color: popular ? "#00AEEF" : "#1E3A5F" }}
          >
            ${price}
          </span>
          <span
            className="text-sm ml-1"
            style={{ color: popular ? "rgba(255,255,255,0.6)" : "#9ca3af" }}
          >
            / visit
          </span>
        </div>

        <ul className="space-y-3 mb-8 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: popular ? "rgba(0,174,239,0.2)" : "rgba(30,58,95,0.08)",
                }}
              >
                <Check size={12} style={{ color: popular ? "#00AEEF" : "#1E3A5F" }} />
              </div>
              <span style={{ color: popular ? "rgba(255,255,255,0.85)" : "#374151" }}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="block text-center py-3.5 px-6 rounded-full font-bold text-sm transition-all duration-200 hover:opacity-90 text-white"
          style={{ backgroundColor: popular ? "#00AEEF" : "#1E3A5F" }}
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
