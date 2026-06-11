import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";
import Link from "next/link";
import { ArrowRight, CheckCircle, Droplets } from 'lucide-react';

export const metadata = {
  title: "Services | Cow Harbor Car Wash",
  description: "Explore our full range of car wash services — from a quick Basic Wash to a comprehensive Full Detail.",
};

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "#1E3A5F" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Our Services
          </span>
          <h1 className="text-5xl font-extrabold text-white mb-4">
            Every Car Deserves the Best Care
          </h1>
          <p className="text-white/75 text-xl max-w-2xl mx-auto leading-relaxed">
            From a quick exterior shine to a full multi-hour detail, Cow Harbor Car Wash offers professional services tailored to your vehicle and your schedule.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1E3A5F" }}>
              Choose Your Package
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              All packages include our satisfaction guarantee. Not happy? We&apos;ll make it right — no questions asked.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => (
              <ServiceCard key={svc.id} {...svc} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              How It Works
            </span>
            <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1E3A5F" }}>
              Our Simple 4-Step Process
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Getting your car washed at Cow Harbor is fast, easy, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Drive In",
                desc: "Pull up to our welcoming facility on Woodbine Ave. No appointment needed for most services.",
              },
              {
                step: "02",
                title: "Choose a Package",
                desc: "Our friendly staff will walk you through our packages and recommend the best fit for your vehicle.",
              },
              {
                step: "03",
                title: "We Get to Work",
                desc: "Our trained team uses premium products and proven techniques to clean your car inside and out.",
              },
              {
                step: "04",
                title: "Drive Away Shining",
                desc: "Inspect your vehicle, and if you're not 100% satisfied, we'll make it right — guaranteed.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-extrabold text-white"
                  style={{ backgroundColor: "#1E3A5F" }}
                >
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: "#1E3A5F" }}>
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span
                className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
                style={{ color: "#00AEEF" }}
              >
                Extras
              </span>
              <h2 className="text-3xl font-extrabold mb-4" style={{ color: "#1E3A5F" }}>
                Customize Your Wash with Add-Ons
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Enhance any package with our popular add-on services. Ask our team about availability when you arrive.
              </p>
              <ul className="space-y-3">
                {[
                  { name: "Ceramic Coating", price: "$99" },
                  { name: "Odor Elimination Treatment", price: "$25" },
                  { name: "Headlight Restoration", price: "$45" },
                  { name: "Scratch & Swirl Removal", price: "$65" },
                  { name: "Pet Hair Removal", price: "$30" },
                  { name: "Engine Bay Cleaning", price: "$40" },
                  { name: "Leather Conditioning", price: "$35" },
                  { name: "Tire Dressing", price: "$15" },
                ].map((addon) => (
                  <li key={addon.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} style={{ color: "#00AEEF" }} />
                      <span className="text-sm font-medium text-gray-700">{addon.name}</span>
                    </div>
                    <span className="text-sm font-bold" style={{ color: "#1E3A5F" }}>
                      {addon.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://d3p2r6ofnvoe67.cloudfront.net/fit-in/1000x1000/filters:strip_exif()/filters:no_upscale()/media/04aa5614-d267-4395-b62b-d34958a1ec62.png"
                alt="Car detailing add-on services"
                className="rounded-2xl w-full h-96 object-cover shadow-xl"
              />
              <div
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(0,174,239,0.1)" }}
                  >
                    <Droplets size={20} style={{ color: "#00AEEF" }} />
                  </div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: "#1E3A5F" }}>
                      Eco-Friendly Products
                    </div>
                    <div className="text-xs text-gray-500">
                      All add-ons use biodegradable, safe formulas
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
            Ready to Book Your Service?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Walk-ins welcome for Basic, Deluxe, and Premium washes. Full Detail requires an appointment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white font-bold text-lg rounded-full transition-all hover:scale-105 shadow-xl"
              style={{ color: "#1E3A5F" }}
            >
              Book Now
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 border border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/25 transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
