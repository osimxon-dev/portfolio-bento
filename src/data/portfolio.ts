/**
 * Single source of truth for every piece of content on the page.
 * Edit this file to update the portfolio — no component changes needed.
 *
 * Values marked TODO are placeholders: replace them with your real links.
 */

export type ProjectVariant = "large" | "tall" | "wide";

export interface Project {
  id: "careerly" | "smena" | "donat-store";
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  variant: ProjectVariant;
}

export interface SocialLink {
  id: "github" | "telegram" | "linkedin";
  label: string;
  handle: string;
  url: string;
}

export const profile = {
  name: "Osimxon Dadaxanov",
  role: "Full-stack & frontend web developer",
  availability: "Available for work",
  bio: "I build scalable web applications end to end, from PostgreSQL schemas and Supabase backends to fast, accessible React interfaces. Lately my focus is AI integrations and careful UI/UX.",
  email: "you@example.com", // TODO: your real email
  cvUrl: "/cv.pdf", // TODO: drop your CV into public/cv.pdf
};

export const techStack: string[] = [
  "React",
  "Vite",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "Gemini API",
];

/** The same stack, grouped for the About page. */
export const stackGroups: { title: string; items: string[] }[] = [
  { title: "Frontend", items: ["React", "Vite", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Supabase"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { title: "AI", items: ["Gemini API"] },
];

export const navLinks: { to: string; label: string }[] = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const location = {
  city: "Samarkand",
  country: "Uzbekistan",
  timeZone: "Asia/Tashkent",
  utcLabel: "UTC+5",
};

export const github = {
  username: "osimxon-dev",
  url: "https://github.com/osimxon-dev",
};

export const projects: Project[] = [
  {
    id: "careerly",
    title: "Careerly",
    subtitle: "Full-stack platform powered by PostgreSQL & Supabase",
    // TODO: confirm — describe what Careerly actually does
    description: "A career platform with a relational PostgreSQL core and a Supabase backend, behind a responsive React front end.",
    tags: ["React", "Supabase", "PostgreSQL", "Tailwind"],
    githubUrl: "https://github.com/osimxon-dev/careerly", // TODO: confirm repo URL
    liveUrl: "#", // TODO: live demo URL
    variant: "large",
  },
  {
    id: "smena",
    title: "Smena",
    subtitle: "E-commerce & management system",
    description: "A storefront and the back office that runs it, in one system.",
    tags: ["React", "Node.js", "MongoDB"], // TODO: confirm the real stack
    githubUrl: "https://github.com/osimxon-dev/smena", // TODO: confirm repo URL
    liveUrl: "#", // TODO: live demo URL
    variant: "tall",
  },
  {
    id: "donat-store",
    title: "Donat-store",
    subtitle: "Built with Vite & Tailwind CSS",
    description: "A donut shop storefront with a menu you can order from.",
    tags: ["Vite", "Tailwind CSS", "React"],
    githubUrl: "https://github.com/osimxon-dev/donat-store", // TODO: confirm repo URL
    liveUrl: "#", // TODO: live demo URL
    variant: "wide",
  },
];

/**
 * Sample data drawn inside the coded project previews.
 * It illustrates each product; it is not real usage data.
 */
export const previewSamples = {
  careerly: {
    query: "Frontend developer",
    results: 128,
    jobs: [
      { title: "Frontend Developer", company: "Registan Labs", place: "Samarkand", type: "Full-time", posted: "2d" },
      { title: "React Native Engineer", company: "Silk Pay", place: "Remote", type: "Contract", posted: "4d" },
      { title: "Junior Backend (Node.js)", company: "Navoi Digital", place: "Tashkent", type: "Full-time", posted: "1w" },
      { title: "UI Designer", company: "Bukhara Soft", place: "Hybrid", type: "Part-time", posted: "1w" },
    ],
  },
  smena: {
    ordersToday: 42,
    orders: [
      { id: "#1042", items: 3, total: 184000, status: "Paid" },
      { id: "#1041", items: 1, total: 59000, status: "Packing" },
      { id: "#1040", items: 5, total: 312500, status: "Paid" },
      { id: "#1039", items: 2, total: 96000, status: "New" },
      { id: "#1038", items: 4, total: 241000, status: "Paid" },
    ],
  },
  donat: [
    { name: "Glazed", price: 12000, icing: ["#f6e7cc", "#e7cb9c"] },
    { name: "Chocolate", price: 15000, icing: ["#7a4a33", "#4a2a1b"] },
    { name: "Pistachio", price: 16000, icing: ["#c3d79c", "#93ad68"] },
  ],
} as const;

export const aiFocus = {
  title: "AI & automation",
  description: "Generative AI features built on the Gemini API, and AI agents that carry out multi-step tasks.",
  skills: ["Generative AI", "Gemini API", "AI agents"],
};

export const services: string[] = ["Frontend", "Full-stack", "AI integrations", "UI/UX"];

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", handle: "osimxon-dev", url: "https://github.com/osimxon-dev" },
  { id: "telegram", label: "Telegram", handle: "@username", url: "#" }, // TODO: https://t.me/<handle>
  { id: "linkedin", label: "LinkedIn", handle: "in/username", url: "#" }, // TODO: LinkedIn profile URL
];
