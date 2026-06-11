"use client";

import { Heart, Shield, CheckCircle, Leaf } from 'lucide-react';
import { values } from "@/lib/data";

function ValueIcon({ icon }: { icon: string }) {
  const cls = "w-7 h-7 text-white";
  switch (icon) {
    case "heart":
      return <Heart className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "check-circle":
      return <CheckCircle className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
    default:
      return <CheckCircle className={cls} />;
  }
}

export default function ValuesSection() {
  return (
    <section className="py-24" style={{ backgroundColor: "#F5F5F5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Our Values
          </span>
          <h2 className="text-4xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
            What We Stand For
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            These principles guide every wash, every interaction, and every decision we make at Cow Harbor Car Wash.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#1E3A5F" }}
              >
                <ValueIcon icon={v.icon} />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#1E3A5F" }}>
                {v.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
