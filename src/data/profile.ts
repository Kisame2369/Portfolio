export const PROFILE = {
  name: "Ivan Nesterenko",
  shortHandle: "IVAN.N // DEV",
  role: "Junior Full-Stack & React Developer",
  location: "Braunschweig, Germany",
  availability: "OPEN FOR FREELANCE",
  headline: "I build websites and web apps for your business.",
  summary:
    "From responsive landing pages to full-stack React apps, I turn ideas into reliable digital products.",
  email: "ivannest42@gmail.com",
  phone: "+380687195960",
  github: "https://github.com/Kisame2369",
  linkedin: "https://www.linkedin.com/in/ivan-nesterenko-frontend-developer/",
  experience: [
    {
      period: "02/2026 - 08/2026",
      title: "Full-Stack Developer (Internship)",
      organization: "Novi-Agro Ltd.",
      highlights: [
        "Developed the corporate website from concept to live deployment.",
        "Implemented frontend interfaces and backend integrations.",
      ],
    },
  ],
  education: [
    {
      period: "10/2024 - 08/2025",
      institution: "IT School GoIT",
      degree: "Full-Stack Developer Program",
    },
    {
      period: "10/2020 - 06/2024",
      institution: "Dragomanov Ukrainian State University",
      degree: "Bachelor's Degree in Computer Science",
    },
  ],
  skillGroups: [
    {
      label: "Core & Markup",
      items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SASS"],
    },
    {
      label: "Frameworks & Libraries",
      items: ["React", "Redux", "Node.js"],
    },
    {
      label: "Tools & Databases",
      items: ["Git", "REST API", "Vercel", "Webpack", "MongoDB"],
    },
  ],
  languages: [
    { name: "English", level: "Conversational" },
    { name: "Russian", level: "Native or Bilingual" },
    { name: "Ukrainian", level: "Native or Bilingual" },
    { name: "German", level: "Basic" },
  ],
} as const;
