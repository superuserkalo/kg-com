export const profile = {
  name: "Kaloyan Gantchev",
  title: "Software Developer / AI Automation Builder",
  email: "kaloyangantchev@gmail.com",
  intro:
    "I build practical web software, automation, and AI-assisted tools for real business problems. This site is a compact place for projects, experiments, and writing about what I am learning in public.",
};

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/superuserkalo",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kaloyan-gantchev/",
  },
];

export const projects = [
  {
    name: "Blaze",
    description: "Open-source agent-building library in Go",
    link: "https://github.com/superuserkalo/blaze",
  },
];

export function buildExternalLink(link: string) {
  const trimmed = link.trim();
  if (/^https?:\/\//i.test(trimmed) || /^\/\//.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) return trimmed;
  return `https://${trimmed}`;
}
