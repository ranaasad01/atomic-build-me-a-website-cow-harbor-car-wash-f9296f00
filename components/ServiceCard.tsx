"use client";

import Link from "next/link";
import { Check, Droplets, Sparkles, Star, Award } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  image: string;
  price: number;
  showImage?: boolean;
}

function ServiceIcon({ icon }: { icon: string }) {
  const cls = "w-6 h-6 text-white";
  switch (icon) {
    case "droplets":
      return <Droplets className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "star":
      return <Star className={cls} />;
    case "award":
      return <Award className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export default function ServiceCard({
  id,
  name,
  tagline,
  description,
  features,
  icon,
  image,
  price,
  showImage = true,
}: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      {showImage && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div
            className="absolute bottom-4 left-4 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#00AEEF" }}
          >
            <ServiceIcon icon={icon} />
          </div>
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold" style={{ color: "#1E3A5F" }}>
            {name}
          </h3>
          <span className="text-2xl font-extrabold" style={{ color: "#00AEEF" }}>
            ${price}
          </span>
        </div>
        <p className="text-sm font-semibold mb-3" style={{ color: "#00AEEF" }}>
          {tagline}
        </p>
        <p className="text-gray-600 text-sm leading-relaxed mb-5">{description}</p>
        <ul className="space-y-2 mb-6 flex-1">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-gray-700">
              <Check size={15} className="shrink-0" style={{ color: "#00AEEF" }} />
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="block text-center py-3 px-6 rounded-full text-white font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-105"
          style={{ backgroundColor: "#1E3A5F" }}
        >
          Book This Service
        </Link>
      </div>
    </div>
  );
}
