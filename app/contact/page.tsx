import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";
import { hours } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, Globe as Facebook, MessageCircle as Twitter, Camera as Instagram } from 'lucide-react';

export const metadata = {
  title: "Contact Us | Cow Harbor Car Wash",
  description: "Get in touch with Cow Harbor Car Wash. Book an appointment, get directions, or ask us anything.",
};

export default function ContactPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "#1E3A5F" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/2 w-96 h-96 rounded-full -translate-x-1/2" style={{ backgroundColor: "#00AEEF" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Get In Touch
          </span>
          <h1 className="text-5xl font-extrabold text-white mb-4">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-white/75 text-xl max-w-2xl mx-auto leading-relaxed">
            Book an appointment, ask about our services, or just say hello. Our friendly team is here to help Monday through Sunday.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div
              className="rounded-2xl p-6 text-center"
              style={{ backgroundColor: "#F5F5F5" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#1E3A5F" }}
              >
                <MapPin size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#1E3A5F" }}>
                Our Location
              </h3>
              <p className="text-gray-600 text-sm">
                25 Woodbine Ave<br />
                Northport, NY 11768
              </p>
              <a
                href="https://maps.google.com/?q=Northport+NY+11768"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm font-semibold"
                style={{ color: "#00AEEF" }}
              >
                Get Directions →
              </a>
            </div>

            <div
              className="rounded-2xl p-6 text-center"
              style={{ backgroundColor: "#F5F5F5" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#1E3A5F" }}
              >
                <Phone size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#1E3A5F" }}>
                Call or Text
              </h3>
              <a
                href="tel:+16315551234"
                className="text-gray-600 text-sm hover:text-[#00AEEF] transition-colors block"
              >
                (631) 555-1234
              </a>
              <a
                href="mailto:info@cowharborcarwash.com"
                className="text-gray-600 text-sm hover:text-[#00AEEF] transition-colors block mt-1"
              >
                info@cowharborcarwash.com
              </a>
              <div className="flex justify-center gap-3 mt-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "#1E3A5F" }}
                  aria-label="Facebook"
                >
                  <Facebook size={14} className="text-white" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "#1E3A5F" }}
                  aria-label="Twitter"
                >
                  <Twitter size={14} className="text-white" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ backgroundColor: "#1E3A5F" }}
                  aria-label="Instagram"
                >
                  <Instagram size={14} className="text-white" />
                </a>
              </div>
            </div>

            <div
              className="rounded-2xl p-6 text-center"
              style={{ backgroundColor: "#F5F5F5" }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: "#1E3A5F" }}
              >
                <Clock size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: "#1E3A5F" }}>
                Hours Today
              </h3>
              <p className="text-gray-600 text-sm mb-2">Mon–Fri: 8:00 AM – 6:00 PM</p>
              <p className="text-gray-600 text-sm mb-2">Saturday: 7:00 AM – 7:00 PM</p>
              <p className="text-gray-600 text-sm">Sunday: 8:00 AM – 5:00 PM</p>
              <span
                className="inline-block mt-3 text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: "#00AEEF" }}
              >
                Walk-ins Welcome
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-extrabold mb-2" style={{ color: "#1E3A5F" }}>
                Book an Appointment
              </h2>
              <p className="text-gray-600 text-sm mb-6">
                Fill out the form below and we&apos;ll confirm your appointment within a few hours. For same-day service, please call us directly.
              </p>
              <ContactForm />
            </div>

            {/* Map + Hours */}
            <div className="space-y-6">
              <MapEmbed />

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: "#1E3A5F" }}>
                  <Clock size={18} style={{ color: "#00AEEF" }} />
                  Full Hours of Operation
                </h3>
                <ul className="space-y-2">
                  {hours.map((h) => {
                    const isWeekend = h.day === "Saturday" || h.day === "Sunday";
                    return (
                      <li
                        key={h.day}
                        className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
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
                  className="mt-4 p-3 rounded-xl text-xs"
                  style={{ backgroundColor: "rgba(0,174,239,0.08)", color: "#1E3A5F" }}
                >
                  <strong>Note:</strong> Full Detail appointments must be scheduled in advance. All other services are walk-in friendly.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold" style={{ color: "#1E3A5F" }}>
              Quick Answers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                q: "Do I need an appointment?",
                a: "Walk-ins are welcome for Basic, Deluxe, and Premium washes. Full Detail requires advance booking.",
              },
              {
                q: "How do I pay?",
                a: "We accept all major credit/debit cards, Apple Pay, Google Pay, and cash.",
              },
              {
                q: "What if I'm not satisfied?",
                a: "Bring your car back within 24 hours and we'll re-wash it free of charge — no questions asked.",
              },
              {
                q: "Do you service large vehicles?",
                a: "Yes! We service all vehicle types including SUVs, trucks, vans, and luxury vehicles.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl p-5"
                style={{ backgroundColor: "#F5F5F5" }}
              >
                <h3 className="font-bold text-sm mb-1.5" style={{ color: "#1E3A5F" }}>
                  {faq.q}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
