export const siteConfig = {
  name: "Aero Tech Precision Manufacturing",
  description: "A value-oriented CNC machine shop in Toronto with over 40 years of experience. We strive to provide quality machined parts at competitive prices.",
  url: "https://aerotechprecision.com",
  ogImage: "https://aerotechprecision.com/og.jpg",
  links: {
    twitter: "https://twitter.com/aerotechprecision",
    linkedin: "https://linkedin.com/company/aerotechprecision",
  },
  address: {
    street: "484 Champagne Drive",
    city: "North York",
    province: "ON",
    postalCode: "M3J 2T9",
    country: "Canada",
  },
  contact: {
    email: "nachiaerotech@gmail.com",
    phone: "416-636-6000",
  },
}

export const navigation = [
  { name: "Capabilities", href: "/capabilities" },
  { name: "Machinery", href: "/machinery" },
  { name: "Quality", href: "/quality" },
  { name: "Industries", href: "/industries" },
  { name: "About", href: "/about" },
  { name: "RFQ", href: "/rfq" },
]

export const capabilities = [
  {
    name: "CNC Milling",
    description: "Precision 3-axis and 5-axis milling operations",
    icon: "milling",
  },
  {
    name: "CNC Lathe",
    description: "High-speed turning with live tooling capabilities",
    icon: "lathe",
  },
  {
    name: "Screw Machining",
    description: "Specialized screw machine operations",
    icon: "screw",
  },
  {
    name: "Heat Treatment",
    description: "Material hardening and heat treatment services",
    icon: "heat-treatment",
  },
  {
    name: "Painting",
    description: "Surface finishing and protective coatings",
    icon: "painting",
  },
  {
    name: "Bending & Forming",
    description: "Metal forming and bending operations",
    icon: "bending",
  },
  {
    name: "Laser Cutting",
    description: "Precision laser cutting services",
    icon: "laser",
  },
]

export const machinery = [
  {
    name: "Haas VF-4",
    type: "CNC Mill",
    travels: "50″ × 20″ × 25″",
    spindle: "8,100 RPM",
    description: "Recently upgraded Haas CNC milling machine for superior precision",
    image: "haas-vf4"
  },
  {
    name: "Haas ST-30",
    type: "CNC Lathe",
    bar: "2.5″ bar capacity",
    spindle: "4,000 RPM",
    description: "Recently upgraded Haas CNC lathe machine for superior precision",
    image: "haas-st30"
  },
  {
    name: "Haas HL-2",
    type: "CNC Lathe",
    bar: "2.5″ bar capacity",
    spindle: "4,000 RPM",
    description: "Additional Haas CNC lathe for high-volume production",
    image: "haas-hl2"
  },
  {
    name: "Matsuura",
    type: "CNC Mill",
    travels: "40″ × 20″ × 20″",
    spindle: "8,000 RPM",
    description: "High-precision Matsuura CNC milling machine",
    image: "matsuura"
  },
]

export const industries = [
  "Architecture & Construction",
  "Automotive",
  "Displays & Stands",
  "Medical",
  "Mining",
  "Packaging",
  "Tooling",
]

export const qualityChecklist = [
  "First-article & in-process inspection",
  "Probing routines and verification",
  "Final inspection with calibrated gauges & CMM",
  "Certificates of Conformance & Material Test Reports",
  "Serialized parts with travelers",
  "Clean protective packaging",
]
