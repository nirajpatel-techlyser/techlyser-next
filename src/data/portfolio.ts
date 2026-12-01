export type PortfolioPillar = "ecommerce" | "apps" | "cms";

export interface Portfolio {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  href: string;
  technologies: string[];
  pillar: PortfolioPillar;
}

export const portfolioFilters: Array<{
  id: "all" | PortfolioPillar;
  label: string;
}> = [
  { id: "all", label: "All" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "apps", label: "Web apps" },
  { id: "cms", label: "CMS & sites" },
];

export const portfolio: Portfolio[] = [
  {
    id: 1,
    title: "Actizio",
    category: "Website Migration & Redesign",
    description:
      "A fitness lifestyle brand empowering athletes and fitness enthusiasts with premium activewear and workout accessories. The website focuses on showcasing products through a clean, high-performance digital experience.",
    image: "/images/portfolio/Actizio.jpg",
    href: "https://actizio.com/",
    technologies: ["Ecommerce", "Fitness", "Clothing", "D2C"],
    pillar: "ecommerce",
  },
  {
    id: 2,
    title: "MATETEA",
    category: "Website Redesign, SEO & Discovery",
    description:
      "Premium Danish tea brand blending traditional South American yerba mate culture with Nordic minimalism. The website showcases high-quality teas through a clean, modern, and conversion-focused shopping journey.",
    image: "/images/portfolio/matetea.jpg",
    href: "https://matetea.dk/",
    technologies: ["UI/UX", "SEO", "Tea", "Wellness"],
    pillar: "ecommerce",
  },
  {
    id: 3,
    title: "MOTHERLY",
    category: "Website Migration, Redesign & SEO",
    description:
      "Website for a lifestyle brand dedicated to supporting new mothers and their little ones with carefully selected maternity and baby products. Designed for effortless browsing, fast performance, and a smooth customer experience.",
    image: "/images/portfolio/Motherlystore.jpg",
    href: "https://motherlystore.com/",
    technologies: ["Maternity", "SEO", "AEO", "Baby Products"],
    pillar: "ecommerce",
  },
  {
    id: 4,
    title: "ORPHIC NUTRITION",
    category: "Web Development & SEO",
    description:
      "High-performance ecommerce website for a premium nutrition brand offering supplements and wellness products to support active lifestyles and everyday health. Designed with a clean shopping experience focused on trust, usability, and conversions.",
    image: "/images/portfolio/ORPHIC.jpg",
    href: "/portfolio",
    technologies: ["Ecommerce", "Nutrition", "Supplements", "CRO"],
    pillar: "ecommerce",
  },
  {
    id: 5,
    title: "INNOSUPPS",
    category: "Brand Website & Conversion UX",
    description:
      "Supplement brand website focused on clarity, trust, and conversion — structured product storytelling with a clean modern interface.",
    image: "/images/portfolio/INNOSUPPS.jpg",
    href: "/portfolio",
    technologies: ["Brand site", "UX", "Supplements"],
    pillar: "cms",
  },
  {
    id: 6,
    title: "LIV BODY",
    category: "Custom Web Experience",
    description:
      "Performance-minded brand experience with strong visual hierarchy and product-led storytelling for an active lifestyle audience.",
    image: "/images/portfolio/Livbody.jpg",
    href: "/portfolio",
    technologies: ["Web design", "Performance", "Lifestyle"],
    pillar: "apps",
  },
];
