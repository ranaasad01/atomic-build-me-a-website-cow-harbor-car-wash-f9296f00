import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Link from "next/link";
import { ArrowRight, Droplets, Sparkles, Star, Award, Check, Shield, Leaf } from 'lucide-react';
import { services, pricingPlans } from "@/lib/data";

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              What We Offer
            </span>
            <h2 className="text-4xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
              Car Wash Packages for Every Need
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From a quick exterior rinse to a full showroom detail, we have the right package for your vehicle and your budget.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => {
              const icons: Record<string, React.ReactNode> = {
                droplets: <Droplets className="w-6 h-6 text-white" />,
                sparkles: <Sparkles className="w-6 h-6 text-white" />,
                star: <Star className="w-6 h-6 text-white" />,
                award: <Award className="w-6 h-6 text-white" />,
              };
              return (
                <div
                  key={svc.id}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "#1E3A5F" }}
                  >
                    {icons[svc.icon]}
                  </div>
                  <h3 className="text-lg font-bold mb-1" style={{ color: "#1E3A5F" }}>
                    {svc.name}
                  </h3>
                  <p className="text-sm font-semibold mb-3" style={{ color: "#00AEEF" }}>
                    Starting at ${svc.price}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {svc.tagline}
                  </p>
                  <ul className="space-y-1.5 mb-5">
                    {svc.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <Check size={12} style={{ color: "#00AEEF" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="text-sm font-semibold flex items-center gap-1 transition-colors"
                    style={{ color: "#00AEEF" }}
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: "#1E3A5F" }}
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24" style={{ backgroundColor: "#1E3A5F" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span
                className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
                style={{ color: "#00AEEF" }}
              >
                Why Cow Harbor
              </span>
              <h2 className="text-4xl font-extrabold text-white mb-6">
                Northport&apos;s Most Trusted Car Wash Since 2005
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                We&apos;re not just a car wash — we&apos;re your neighbors. For over 20 years, families across Northport, Huntington, and the surrounding communities have trusted us to keep their vehicles looking their best.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Shield className="w-5 h-5" />, text: "Eco-friendly, biodegradable cleaning products" },
                  { icon: <Leaf className="w-5 h-5" />, text: "Water reclamation system — we conserve every drop" },
                  { icon: <Star className="w-5 h-5" />, text: "Trained, background-checked detailing professionals" },
                  { icon: <Check className="w-5 h-5" />, text: "100% satisfaction guarantee on every service" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "rgba(0,174,239,0.2)", color: "#00AEEF" }}
                    >
                      {item.icon}
                    </div>
                    <span className="text-white/85 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:opacity-90"
                style={{ backgroundColor: "#00AEEF", color: "#ffffff" }}
              >
                Our Story
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://s3-media0.fl.yelpcdn.com/bphoto/b7zn6dASMBR7AElX4BbXMw/ls.jpg"
                alt="Cow Harbor Car Wash team at work"
                className="rounded-2xl w-full h-96 object-cover shadow-2xl"
              />
              <div
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
              >
                <div className="text-3xl font-extrabold" style={{ color: "#1E3A5F" }}>20+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
              <div
                className="absolute -top-6 -right-6 rounded-2xl p-5 shadow-xl"
                style={{ backgroundColor: "#00AEEF" }}
              >
                <div className="text-3xl font-extrabold text-white">50K+</div>
                <div className="text-sm text-white/80">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              Simple Pricing
            </span>
            <h2 className="text-4xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
              Transparent, Fair Prices
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              No hidden fees, no surprises. Choose the package that fits your needs and budget.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className="rounded-2xl p-6 text-center transition-all hover:scale-105"
                style={{
                  backgroundColor: plan.popular ? "#1E3A5F" : "#F5F5F5",
                  border: plan.popular ? "2px solid #00AEEF" : "2px solid transparent",
                }}
              >
                {plan.popular && (
                  <span
                    className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3 text-white"
                    style={{ backgroundColor: "#00AEEF" }}
                  >
                    Popular
                  </span>
                )}
                <div
                  className="text-lg font-bold mb-1"
                  style={{ color: plan.popular ? "#ffffff" : "#1E3A5F" }}
                >
                  {plan.name}
                </div>
                <div
                  className="text-4xl font-extrabold mb-1"
                  style={{ color: plan.popular ? "#00AEEF" : "#1E3A5F" }}
                >
                  ${plan.price}
                </div>
                <div
                  className="text-xs mb-4"
                  style={{ color: plan.popular ? "rgba(255,255,255,0.6)" : "#9ca3af" }}
                >
                  per visit
                </div>
                <Link
                  href="/pricing"
                  className="block py-2 px-4 rounded-full text-xs font-semibold transition-all hover:opacity-90 text-white"
                  style={{ backgroundColor: plan.popular ? "#00AEEF" : "#1E3A5F" }}
                >
                  See Details
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all hover:opacity-90"
              style={{ backgroundColor: "#00AEEF", color: "#ffffff" }}
            >
              Compare All Packages
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <ContactSection />

      {/* CTA Banner */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #00AEEF 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready for a Spotless Ride?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Visit us today or book your appointment online. Walk-ins always welcome!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white font-bold text-lg rounded-full transition-all hover:scale-105 shadow-xl"
              style={{ color: "#1E3A5F" }}
            >
              Book an Appointment
              <ArrowRight size={20} />
            </Link>
            <a
              href="tel:+16315551234"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 border border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/25 transition-all"
            >
              Call (631) 555-1234
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
