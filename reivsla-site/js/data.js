/**
 * Default portfolio projects for Reivsla Development
 * Admin can override via localStorage
 */
const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "Nexus Dashboard",
    description: "Fintech operasyon paneli. Real-time veri, rol bazlı erişim ve yüksek yoğunluklu UI.",
    tags: ["React", "TypeScript", "Node"],
    category: "web",
    year: "2025",
    featured: true
  },
  {
    id: "p2",
    title: "Lumina Commerce",
    description: "Headless e-ticaret deneyimi. Performans odaklı storefront ve özel checkout akışı.",
    tags: ["Next.js", "Shopify", "Tailwind"],
    category: "web",
    year: "2025",
    featured: true
  },
  {
    id: "p3",
    title: "Orbit Design System",
    description: "Ölçeklenebilir component library ve token sistemi. Figma + kod senkronu.",
    tags: ["Design System", "Storybook", "CSS"],
    category: "design",
    year: "2024",
    featured: true
  },
  {
    id: "p4",
    title: "Pulse Analytics API",
    description: "Yüksek throughput event pipeline ve self-serve raporlama altyapısı.",
    tags: ["Node", "PostgreSQL", "Redis"],
    category: "backend",
    year: "2024",
    featured: false
  },
  {
    id: "p5",
    title: "Aether Mobile",
    description: "Cross-platform sağlık takip uygulaması. Offline-first ve smooth animasyonlar.",
    tags: ["React Native", "Expo"],
    category: "mobile",
    year: "2025",
    featured: true
  },
  {
    id: "p6",
    title: "Forge CMS",
    description: "İçerik ekipleri için hızlı, esnek headless CMS ve editor deneyimi.",
    tags: ["Next.js", "Sanity", "TypeScript"],
    category: "web",
    year: "2024",
    featured: false
  }
];

function getProjects() {
  try {
    const stored = localStorage.getItem("reivsla_projects");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {}
  return [...DEFAULT_PROJECTS];
}

function saveProjects(projects) {
  localStorage.setItem("reivsla_projects", JSON.stringify(projects));
}

function resetProjects() {
  localStorage.removeItem("reivsla_projects");
}
