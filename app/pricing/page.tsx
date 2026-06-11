import PricingCard from "@/components/PricingCard";
import { pricingPlans } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, Check, X } from 'lucide-react';

export const metadata = {
  title: "Pricing | Cow Harbor Car Wash",
  description: "Transparent, fair pricing for every car wash package. No hidden fees — just a sparkling clean car.",
};

const comparisonFeatures = [
  { feature: "Exterior Hand Wash", basic: true, deluxe: true, premium: true, detail: true },
  { feature: "High-Pressure Rinse", basic: true, deluxe: true, premium: true, detail: true },
  { feature: "Wheel & Tire Cleaning", basic: true, deluxe: true, premium: true, detail: true },
  { feature: "Window Cleaning", basic: true, deluxe: true, premium: true, detail: true },
  { feature: "Hand Towel Dry", basic: true, deluxe: true, premium: true, detail: true },
  { feature: "Interior Vacuum", basic: false, deluxe: true, premium: true, detail: true },
  { feature: "Dashboard Wipe-Down", basic: false, deluxe: true, premium: true, detail: true },
  { feature: "Tire Shine", basic: false, deluxe: true, premium: true, detail: true },
  { feature: "Air Freshener", basic: false, deluxe: true, premium: true, detail: true },
  { feature: "Hand Wax & Polish", basic: false, deluxe: false, premium: true, detail: true },
  { feature: "Clay Bar Treatment", basic: false, deluxe: false, premium: true, detail: true },
  { feature: "Leather Conditioning", basic: false, deluxe: false, premium: true, detail: true },
  { feature: "Engine Bay Wipe-Down", basic: false, deluxe: false, premium: true, detail: true },
  { feature: "Paint Decontamination", basic: false, deluxe: false, premium: false, detail: true },
  { feature: "Multi-Stage Paint Correction", basic: false, deluxe: false, premium: false, detail: true },
  { feature: "Full Interior Shampoo", basic: false, deluxe: false, premium: false, detail: true },
  { feature: "Headlight Restoration", basic: false, deluxe: false, premium: false, detail: true },
  { feature: "Complimentary Follow-Up Wash", basic: false, deluxe: false, premium: false, detail: true },
];

export default function PricingPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "#1E3A5F" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Pricing
          </span>
          <h1 className="text-5xl font-extrabold text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-white/75 text-xl max-w-2xl mx-auto leading-relaxed">
            No hidden fees, no upsell pressure. Pick the package that fits your needs and drive away shining. Every service backed by our 100% satisfaction guarantee.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} {...plan} />
            ))}
          </div>

          <div
            className="mt-10 p-5 rounded-2xl text-center text-sm"
            style={{ backgroundColor: "rgba(0,174,239,0.08)", color: "#1E3A5F" }}
          >
            <strong>Satisfaction Guaranteed:</strong> If you&apos;re not completely happy with your wash, bring your car back within 24 hours and we&apos;ll re-wash it free of charge.
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              Compare
            </span>
            <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1E3A5F" }}>
              Full Feature Comparison
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              See exactly what&apos;s included in each package so you can make the best choice for your vehicle.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: "#1E3A5F" }}>
                    <th className="text-left py-4 px-6 text-white font-semibold text-sm w-1/3">
                      Feature
                    </th>
                    <th className="py-4 px-4 text-white font-semibold text-sm text-center">
                      Basic<br />
                      <span style={{ color: "#00AEEF" }}>$18</span>
                    </th>
                    <th className="py-4 px-4 text-white font-semibold text-sm text-center">
                      Deluxe<br />
                      <span style={{ color: "#00AEEF" }}>$34</span>
                    </th>
                    <th className="py-4 px-4 text-white font-semibold text-sm text-center">
                      Premium<br />
                      <span style={{ color: "#00AEEF" }}>$59</span>
                    </th>
                    <th className="py-4 px-4 text-white font-semibold text-sm text-center">
                      Full Detail<br />
                      <span style={{ color: "#00AEEF" }}>$149</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr
                      key={row.feature}
                      className="border-b border-gray-100 last:border-0"
                      style={{ backgroundColor: i % 2 === 0 ? "#ffffff" : "#fafafa" }}
                    >
                      <td className="py-3 px-6 text-sm font-medium text-gray-700">
                        {row.feature}
                      </td>
                      {[row.basic, row.deluxe, row.premium, row.detail].map((val, j) => (
                        <td key={j} className="py-3 px-4 text-center">
                          {val ? (
                            <Check size={18} className="mx-auto" style={{ color: "#00AEEF" }} />
                          ) : (
                            <X size={18} className="mx-auto text-gray-300" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              FAQ
            </span>
            <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1E3A5F" }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Do I need an appointment?",
                a: "Walk-ins are welcome for Basic, Deluxe, and Premium washes. Full Detail services require an appointment due to the time involved. Call us or use our online form to schedule.",
              },
              {
                q: "How long does each service take?",
                a: "Basic Wash: 20–30 min. Deluxe Wash: 45–60 min. Premium Wash: 1.5–2 hours. Full Detail: 4–6 hours depending on vehicle size and condition.",
              },
              {
                q: "Do you offer fleet or corporate pricing?",
                a: "Yes! We offer discounted rates for businesses with multiple vehicles. Contact us to discuss a custom fleet plan.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, debit cards, Apple Pay, Google Pay, and cash.",
              },
              {
                q: "Is your facility safe for all vehicle types?",
                a: "Absolutely. We service all vehicle types including sedans, SUVs, trucks, vans, and luxury vehicles. Our team is trained to handle every make and model with care.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl p-6"
                style={{ backgroundColor: "#F5F5F5" }}
              >
                <h3 className="font-bold mb-2" style={{ color: "#1E3A5F" }}>
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #00AEEF 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Pick Your Package &amp; Book Today
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Your car will thank you. Our team is ready to make it shine.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white font-bold text-lg rounded-full transition-all hover:scale-105 shadow-xl"
            style={{ color: "#1E3A5F" }}
          >
            Book an Appointment
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
