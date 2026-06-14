export const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Fleet", path: "/fleet" },
  { label: "Coverage", path: "/coverage" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export const images = {
  hero:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85",
  warehouse:
    "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=85",
  truck:
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85",
  containers:
    "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1400&q=85",
  packages:
    "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1400&q=85",
};

export const statsData = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Monthly Deliveries" },
  { value: "25+", label: "Fleet Vehicles" },
  { value: "50+", label: "Business Partners" },
];

export const servicesData = [
  {
    id: 1,
    title: "Cargo Delivery",
    category: "Delivery",
    description:
      "Safe cargo delivery for business and personal shipments across selected national routes.",
    bestFor: "Retail stock, office goods, and regular cargo movement.",
    benefits: ["Route planning", "Cargo protection", "Business scheduling"],
    icon: "Package",
  },
  {
    id: 2,
    title: "Freight Forwarding",
    category: "Freight",
    description:
      "Professional freight coordination for intercity shipment and business supply chains.",
    bestFor: "Importers, distributors, and companies moving larger goods.",
    benefits: ["Freight coordination", "Document support", "Route visibility"],
    icon: "Ship",
  },
  {
    id: 3,
    title: "Trucking Services",
    category: "Delivery",
    description:
      "Flexible trucking support for medium and large-scale cargo movement.",
    bestFor: "Manufacturing stock, warehouse transfer, and retail replenishment.",
    benefits: ["Flexible fleet", "Trained drivers", "Scheduled pickup"],
    icon: "Truck",
  },
  {
    id: 4,
    title: "Warehouse Storage",
    category: "Storage",
    description:
      "Secure storage for business inventory, transfer preparation, and distribution needs.",
    bestFor: "Retailers, manufacturers, and e-commerce inventory.",
    benefits: ["Managed storage", "Stock handling", "Distribution support"],
    icon: "Warehouse",
  },
  {
    id: 5,
    title: "Business Distribution",
    category: "Business",
    description:
      "Distribution support for retailers, manufacturers, and branch networks.",
    bestFor: "Multi-branch delivery, store replenishment, and regional stock movement.",
    benefits: ["Branch routing", "Delivery batching", "Account support"],
    icon: "Network",
  },
  {
    id: 6,
    title: "Last-Mile Delivery",
    category: "Delivery",
    description:
      "Efficient final delivery service for customers and business destinations.",
    bestFor: "E-commerce sellers, documents, parcels, and local business delivery.",
    benefits: ["Fast dispatch", "Customer-ready handoff", "Local route coverage"],
    icon: "MapPin",
  },
  {
    id: 7,
    title: "Cold Chain Logistics",
    category: "Special",
    description:
      "Temperature-controlled logistics for goods requiring careful handling.",
    bestFor: "Food, healthcare goods, and sensitive product shipments.",
    benefits: ["Stable temperature", "Special handling", "Protected movement"],
    icon: "Snowflake",
  },
  {
    id: 8,
    title: "Express Delivery",
    category: "Express",
    description:
      "Fast delivery solution for urgent business shipments and priority cargo.",
    bestFor: "Urgent documents, high-priority parcels, and time-sensitive shipments.",
    benefits: ["Priority dispatch", "Direct communication", "Fast routing"],
    icon: "Zap",
  },
];

export const fleetData = [
  {
    id: 1,
    name: "Box Truck",
    capacity: "Up to 5 tons",
    bestUse: "Retail goods and business stock",
    description: "Protected cargo space for medium shipment volume.",
    icon: "Truck",
  },
  {
    id: 2,
    name: "Pickup",
    capacity: "Up to 1 ton",
    bestUse: "Local delivery",
    description: "Flexible option for small to medium local shipments.",
    icon: "PackageCheck",
  },
  {
    id: 3,
    name: "Container Truck",
    capacity: "Large cargo",
    bestUse: "Industrial freight",
    description: "Suitable for heavy shipment and high-volume freight needs.",
    icon: "Boxes",
  },
  {
    id: 4,
    name: "Wingbox Truck",
    capacity: "Large-volume cargo",
    bestUse: "Warehouse transfer",
    description: "Efficient loading for business distribution and stock transfer.",
    icon: "Truck",
  },
  {
    id: 5,
    name: "Motorcycle Courier",
    capacity: "Small packages",
    bestUse: "Last-mile delivery",
    description: "Fast option for documents, parcels, and customer destinations.",
    icon: "Bike",
  },
  {
    id: 6,
    name: "Refrigerated Truck",
    capacity: "Temperature-controlled cargo",
    bestUse: "Cold chain delivery",
    description: "Designed for goods requiring stable temperature control.",
    icon: "Snowflake",
  },
];

export const coverageData = [
  {
    id: 1,
    region: "Java",
    cities: ["Jakarta", "Bandung", "Semarang", "Yogyakarta", "Surabaya"],
    services: ["Cargo Delivery", "Trucking", "Warehouse Distribution"],
    note: "Daily and scheduled routes for high-volume business corridors.",
  },
  {
    id: 2,
    region: "Bali",
    cities: ["Denpasar", "Badung", "Gianyar"],
    services: ["Cargo Delivery", "Business Distribution"],
    note: "Retail and hospitality distribution support for selected routes.",
  },
  {
    id: 3,
    region: "Sumatra",
    cities: ["Medan", "Palembang", "Lampung"],
    services: ["Freight Forwarding", "Cargo Delivery"],
    note: "Freight coordination and intercity cargo movement.",
  },
  {
    id: 4,
    region: "Kalimantan",
    cities: ["Balikpapan", "Samarinda", "Banjarmasin"],
    services: ["Freight", "Trucking"],
    note: "Selected trucking and freight support for business shipments.",
  },
  {
    id: 5,
    region: "Sulawesi",
    cities: ["Makassar", "Manado"],
    services: ["Cargo Delivery", "Selected Routes"],
    note: "Cargo handling for selected national and regional lanes.",
  },
  {
    id: 6,
    region: "Selected National Routes",
    cities: ["Inter-island cargo lanes", "Custom B2B routes"],
    services: ["Freight Forwarding", "Distribution Planning"],
    note: "Route consultation for shipments outside the main coverage list.",
  },
];

export const testimonialsData = [
  {
    id: 1,
    name: "Raka Pratama",
    companyType: "Retail Business Owner",
    rating: 5,
    review:
      "TransNusa Logistics helped us manage store distribution more efficiently. Their team is responsive and professional.",
  },
  {
    id: 2,
    name: "Maya Santoso",
    companyType: "E-commerce Seller",
    rating: 5,
    review:
      "The delivery process is clear, fast, and reliable. It makes our business operations easier.",
  },
  {
    id: 3,
    name: "Andi Wijaya",
    companyType: "Manufacturing Manager",
    rating: 5,
    review:
      "Their trucking and cargo handling service is suitable for our monthly distribution needs.",
  },
  {
    id: 4,
    name: "Dewi Lestari",
    companyType: "Food Distribution Lead",
    rating: 5,
    review:
      "The cold chain support gives us a more organized way to move sensitive goods between cities.",
  },
  {
    id: 5,
    name: "Bima Saputra",
    companyType: "Warehouse Coordinator",
    rating: 5,
    review:
      "Their pickup scheduling and warehouse transfer process helped reduce delays in our branch deliveries.",
  },
  {
    id: 6,
    name: "Nadia Putri",
    companyType: "Procurement Manager",
    rating: 5,
    review:
      "TransNusa provides practical communication and clear service options for recurring business shipments.",
  },
];

export const faqData = [
  {
    question: "What areas do you serve?",
    answer:
      "We serve major routes across Java, Bali, Sumatra, Kalimantan, Sulawesi, and selected national routes.",
  },
  {
    question: "Can I request a custom delivery quote?",
    answer:
      "Yes. You can request a quote using the frontend quote form or contact us through WhatsApp.",
  },
  {
    question: "Do you provide warehouse storage?",
    answer:
      "Yes. TransNusa Logistics provides warehouse storage support for business inventory and distribution needs.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact us through WhatsApp, email, phone, or the contact form on the website.",
  },
];

export const processSteps = [
  {
    title: "Request a Quote",
    description: "Share shipment details through the quote form or WhatsApp.",
    icon: "ClipboardCheck",
  },
  {
    title: "Schedule Pickup",
    description: "Our team arranges pickup timing, vehicle type, and route.",
    icon: "CalendarClock",
  },
  {
    title: "Cargo Processing",
    description: "Goods are checked, sorted, documented, and prepared.",
    icon: "Boxes",
  },
  {
    title: "Delivery in Progress",
    description: "Shipments move through planned hubs and delivery routes.",
    icon: "Route",
  },
  {
    title: "Package Arrives Safely",
    description: "Cargo reaches its destination with professional handoff.",
    icon: "CheckCircle2",
  },
];

export const whyChooseUs = [
  {
    title: "On-time delivery",
    description: "Structured scheduling and route planning for business cargo.",
    icon: "Clock",
  },
  {
    title: "Safe cargo handling",
    description: "Professional packing, transfer, and handling procedures.",
    icon: "ShieldCheck",
  },
  {
    title: "Professional team",
    description: "Dedicated logistics support for quote, pickup, and delivery.",
    icon: "Users",
  },
  {
    title: "Wide coverage area",
    description: "Regional routes across key logistics corridors in Indonesia.",
    icon: "Map",
  },
  {
    title: "Real-time support",
    description: "Responsive support via phone, email, and WhatsApp contact.",
    icon: "Headphones",
  },
  {
    title: "Flexible solutions",
    description: "Service options for cargo, freight, storage, and distribution.",
    icon: "Settings2",
  },
];

export const serviceOptions = servicesData.map((service) => service.title);
