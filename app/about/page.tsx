import ValuesSection from "@/components/ValuesSection";
import Testimonials from "@/components/Testimonials";
import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export const metadata = {
  title: "About Us | Cow Harbor Car Wash",
  description: "Learn the story behind Cow Harbor Car Wash — Northport's trusted neighborhood car wash since 2005.",
};

const team = [
  {
    name: "Frank Deluca",
    role: "Founder & Owner",
    bio: "Frank opened Cow Harbor Car Wash in 2005 with a simple mission: give every Northport neighbor the same care he'd want for his own car. Twenty years later, that mission hasn't changed.",
    image: "https://m.media-amazon.com/images/M/MV5BMjMwMDkzOTUwNl5BMl5BanBnXkFtZTgwNDg3MjQ2MzE@._V1_.jpg",
  },
  {
    name: "Maria Santos",
    role: "Head Detailer",
    bio: "With 15 years of professional detailing experience, Maria leads our detail team with an eye for perfection. She's the reason our Full Detail customers keep coming back.",
    image: "https://static.wikia.nocookie.net/allmychildren/images/6/6a/C21d795303838d31c9b0e8f2defd5b0d.jpg/revision/latest?cb=20191221202319",
  },
  {
    name: "Tyler Brooks",
    role: "Customer Experience Manager",
    bio: "Tyler ensures every customer leaves with a smile. He manages our booking system, handles special requests, and makes sure our service always exceeds expectations.",
    image: "https://m.media-amazon.com/images/M/MV5BZGEwNzRiZmEtYTBjOS00ZmM1LThkZjAtY2YxNWFjMjIzMTE3XkEyXkFqcGc@._V1_CR225,0,3333,5000_.jpg",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "#1E3A5F" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full" style={{ backgroundColor: "#00AEEF" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
            style={{ color: "#00AEEF" }}
          >
            Our Story
          </span>
          <h1 className="text-5xl font-extrabold text-white mb-4">
            More Than a Car Wash — We&apos;re Your Neighbors
          </h1>
          <p className="text-white/75 text-xl max-w-2xl mx-auto leading-relaxed">
            For over 20 years, Cow Harbor Car Wash has been a cornerstone of the Northport community, built on trust, quality, and a genuine love for what we do.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span
                className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
                style={{ color: "#00AEEF" }}
              >
                How It Started
              </span>
              <h2 className="text-3xl font-extrabold mb-6" style={{ color: "#1E3A5F" }}>
                A Local Dream, Built on Hard Work
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  In 2005, Frank Deluca opened Cow Harbor Car Wash on Woodbine Avenue with nothing more than a pressure washer, a bucket of premium soap, and an unwavering commitment to quality. His philosophy was simple: treat every car like it belongs to a friend.
                </p>
                <p>
                  Word spread quickly through Northport. Neighbors told neighbors. Families who brought in their minivans became regulars. Local businesses started scheduling fleet washes. Within two years, Cow Harbor had become the go-to car wash for the entire North Shore community.
                </p>
                <p>
                  Today, we&apos;ve served over 50,000 vehicles and grown our team to 12 dedicated professionals — but our values haven&apos;t changed one bit. Every car that pulls into our bay gets the same attention, care, and pride that Frank put into that very first wash.
                </p>
                <p>
                  We&apos;re proud to be part of this community, and we&apos;re grateful for every customer who trusts us with their vehicle. That trust is something we never take for granted.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://s3-media0.fl.yelpcdn.com/bphoto/83NT2hfWAtCV3NBY3OofOQ/ls.jpg"
                alt="Cow Harbor Car Wash history"
                className="rounded-2xl w-full h-[480px] object-cover shadow-xl"
              />
              <div
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-2xl font-extrabold" style={{ color: "#1E3A5F" }}>
                  400+ Reviews
                </div>
                <div className="text-sm text-gray-500">on Google</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <ValuesSection />

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
              style={{ color: "#00AEEF" }}
            >
              Meet the Team
            </span>
            <h2 className="text-3xl font-extrabold mb-3" style={{ color: "#1E3A5F" }}>
              The People Behind the Shine
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Our team of trained professionals brings passion, expertise, and a genuine care for your vehicle to every single wash.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-0.5" style={{ color: "#1E3A5F" }}>
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold mb-3" style={{ color: "#00AEEF" }}>
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24" style={{ backgroundColor: "#1E3A5F" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span
                className="inline-block text-sm font-bold tracking-widest uppercase mb-3"
                style={{ color: "#00AEEF" }}
              >
                Community
              </span>
              <h2 className="text-3xl font-extrabold text-white mb-6">
                Giving Back to Northport
              </h2>
              <div className="space-y-4 text-white/75 leading-relaxed">
                <p>
                  Being a local business means more than just serving customers — it means being an active part of the community we call home. Every year, Cow Harbor Car Wash sponsors local youth sports teams, participates in Northport Village events, and donates a portion of proceeds to Long Island environmental initiatives.
                </p>
                <p>
                  We also partner with local schools for fundraising car wash events, giving back to the next generation of Northport residents. Because when our community thrives, we all thrive.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { label: "Youth Teams Sponsored", value: "12+" },
                  { label: "Community Events", value: "50+" },
                  { label: "Gallons Water Saved", value: "1M+" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-extrabold" style={{ color: "#00AEEF" }}>
                      {stat.value}
                    </div>
                    <div className="text-white/60 text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://cowharbor.org/wp-content/uploads/2014/06/Great-Cow-Hbr-Day-2002-026.jpg"
                alt="Cow Harbor community involvement"
                className="rounded-2xl w-full h-96 object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #00AEEF 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Come Experience the Difference
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of satisfied Northport neighbors who trust Cow Harbor Car Wash.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white font-bold text-lg rounded-full transition-all hover:scale-105 shadow-xl"
              style={{ color: "#1E3A5F" }}
            >
              Book Your Wash
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 border border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/25 transition-all"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
