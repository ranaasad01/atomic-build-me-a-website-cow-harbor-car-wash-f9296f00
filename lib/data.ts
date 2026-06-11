export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    id: "basic",
    name: "Basic Wash",
    tagline: "A quick, thorough clean for everyday drivers.",
    description:
      "Our Basic Wash is perfect for keeping your vehicle looking fresh between deeper cleans. We use premium soap and high-pressure rinse systems to remove road grime, dust, and light dirt.",
    features: [
      "Exterior hand wash",
      "High-pressure rinse",
      "Wheel & tire cleaning",
      "Window cleaning",
      "Air dry & hand towel finish",
    ],
    icon: "droplets",
    image: "http://gforceautodetailing.com/cdn/shop/files/deluxe_wash_and_wax_vibrant_pink_foam.png?v=1751706634",
    price: 18,
  },
  {
    id: "deluxe",
    name: "Deluxe Wash",
    tagline: "Inside and out — the complete refresh.",
    description:
      "The Deluxe Wash goes beyond the exterior. We vacuum the interior, wipe down surfaces, and treat your vehicle to a full exterior wash with tire shine and a hand-dry finish.",
    features: [
      "Everything in Basic Wash",
      "Interior vacuum",
      "Dashboard & console wipe-down",
      "Door jamb cleaning",
      "Tire shine application",
      "Air freshener",
    ],
    icon: "sparkles",
    image: "https://osren.com/blog/wp-content/uploads/2022/05/Pic1.jpg",
    price: 34,
  },
  {
    id: "premium",
    name: "Premium Wash",
    tagline: "Showroom shine, every time.",
    description:
      "Our Premium Wash is for drivers who demand the best. Hand wax, clay bar treatment, and a meticulous interior detail leave your car looking and smelling brand new.",
    features: [
      "Everything in Deluxe Wash",
      "Hand wax & polish",
      "Clay bar treatment",
      "Leather/upholstery conditioning",
      "Glass treatment (streak-free)",
      "Engine bay wipe-down",
      "Odor elimination treatment",
    ],
    icon: "star",
    image: "https://www.detailedimage.com/Ask-a-Pro/wp-content/uploads/2010/08/what_is_a_full_detail.jpg",
    price: 59,
  },
  {
    id: "full-detail",
    name: "Full Detail",
    tagline: "The ultimate restoration experience.",
    description:
      "Our Full Detail package is a comprehensive, multi-hour service that restores your vehicle to near-showroom condition. Ideal for pre-sale prep, seasonal deep cleans, or simply treating your car right.",
    features: [
      "Everything in Premium Wash",
      "Paint decontamination",
      "Multi-stage paint correction",
      "Ceramic coating option",
      "Full interior shampoo",
      "Headlight restoration",
      "Trim restoration",
      "Complimentary follow-up wash",
    ],
    icon: "award",
    image: "https://easthillcarwash.com/wp-content/uploads/2019/10/the-basic-wash-1-500x500.jpg",
    price: 149,
  },
];

export const pricingPlans = [
  {
    id: "basic",
    name: "Basic Wash",
    price: 18,
    popular: false,
    description: "Quick exterior clean for everyday maintenance.",
    features: [
      "Exterior hand wash",
      "High-pressure rinse",
      "Wheel & tire cleaning",
      "Window cleaning",
      "Air dry & hand towel finish",
    ],
    cta: "Book Basic Wash",
  },
  {
    id: "deluxe",
    name: "Deluxe Wash",
    price: 34,
    popular: false,
    description: "Full interior & exterior refresh.",
    features: [
      "Everything in Basic",
      "Interior vacuum",
      "Dashboard & console wipe",
      "Door jamb cleaning",
      "Tire shine application",
      "Air freshener",
    ],
    cta: "Book Deluxe Wash",
  },
  {
    id: "premium",
    name: "Premium Wash",
    price: 59,
    popular: true,
    description: "Showroom-quality shine inside and out.",
    features: [
      "Everything in Deluxe",
      "Hand wax & polish",
      "Clay bar treatment",
      "Leather conditioning",
      "Streak-free glass treatment",
      "Engine bay wipe-down",
      "Odor elimination",
    ],
    cta: "Book Premium Wash",
  },
  {
    id: "full-detail",
    name: "Full Detail",
    price: 149,
    popular: false,
    description: "Complete restoration — the ultimate treatment.",
    features: [
      "Everything in Premium",
      "Paint decontamination",
      "Multi-stage paint correction",
      "Full interior shampoo",
      "Headlight restoration",
      "Trim restoration",
      "Complimentary follow-up wash",
    ],
    cta: "Book Full Detail",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Mike T.",
    location: "Northport, NY",
    rating: 5,
    text: "Cow Harbor Car Wash is hands down the best in the area. My truck came out looking better than the day I bought it. The team is friendly, fast, and incredibly thorough.",
    service: "Premium Wash",
  },
  {
    id: 2,
    name: "Sarah L.",
    location: "Centerport, NY",
    rating: 5,
    text: "I've been coming here for three years and the quality never drops. The Full Detail service is absolutely worth every penny — my car smells and looks brand new every time.",
    service: "Full Detail",
  },
  {
    id: 3,
    name: "James R.",
    location: "Huntington, NY",
    rating: 5,
    text: "Quick, professional, and affordable. The Deluxe Wash is my go-to every two weeks. They always get the wheels spotless, which other places miss.",
    service: "Deluxe Wash",
  },
  {
    id: 4,
    name: "Patricia M.",
    location: "Cold Spring Harbor, NY",
    rating: 5,
    text: "Brought my SUV in before a road trip and the team went above and beyond. The interior was immaculate and the exterior shine lasted weeks. Highly recommend!",
    service: "Premium Wash",
  },
  {
    id: 5,
    name: "David K.",
    location: "Commack, NY",
    rating: 5,
    text: "Best car wash on Long Island, period. The staff remembers your name, the prices are fair, and the results speak for themselves. This is a true community gem.",
    service: "Basic Wash",
  },
  {
    id: 6,
    name: "Linda H.",
    location: "Smithtown, NY",
    rating: 5,
    text: "I was skeptical about the Full Detail price but wow — they removed a stain I thought was permanent and the paint looks like it was just polished at the dealership.",
    service: "Full Detail",
  },
];

export const values = [
  {
    title: "Community First",
    description:
      "We're proud to be a Northport institution. Every car we wash belongs to a neighbor, and we treat it that way.",
    icon: "heart",
  },
  {
    title: "Quality Without Compromise",
    description:
      "We use only premium, eco-friendly products and proven techniques to deliver results that exceed expectations every time.",
    icon: "shield",
  },
  {
    title: "Honest Pricing",
    description:
      "No hidden fees, no upsell pressure. You'll always know exactly what you're getting and what you're paying.",
    icon: "check-circle",
  },
  {
    title: "Environmental Responsibility",
    description:
      "Our water reclamation system and biodegradable soaps minimize our environmental footprint while maximizing your car's shine.",
    icon: "leaf",
  },
];

export const hours = [
  { day: "Monday", open: "8:00 AM", close: "6:00 PM" },
  { day: "Tuesday", open: "8:00 AM", close: "6:00 PM" },
  { day: "Wednesday", open: "8:00 AM", close: "6:00 PM" },
  { day: "Thursday", open: "8:00 AM", close: "6:00 PM" },
  { day: "Friday", open: "8:00 AM", close: "7:00 PM" },
  { day: "Saturday", open: "7:00 AM", close: "7:00 PM" },
  { day: "Sunday", open: "8:00 AM", close: "5:00 PM" },
];
