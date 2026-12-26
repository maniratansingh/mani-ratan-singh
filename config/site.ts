export const siteConfig = {
  name: "Mani Ratan Pratap Singh",
  displayName: "Mani Ratan Singh",
  title: "Mani Ratan Singh",
  description:
    "Personal website of Mani Ratan Singh from Ayodhya, India. I enjoy exploring ideas, building what I find interesting, and taking photographs.",
  url: "https://maniratansingh.com",
  ogImage: "https://maniratansingh.com/og.jpg",
  author: "Mani Ratan Pratap Singh",
  initials: "MRPS",
  motto: "I just build what I find interesting and have fun along the way.",
  location: "Ayodhya, Uttar Pradesh, India",
  links: {
    github: "https://github.com/maniratansingh",
    techLab: "https://mrps.in",
    instagram: "https://www.instagram.com/maniratanpratapsingh/",
    email: "mailto:email@mrps.in",
  },
  navItems: [
    { label: "Work", href: "/work" },
    { label: "Photos", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/connect" },
    { label: "Vault", href: "/vault" },
  ],
};

export type SiteConfig = typeof siteConfig;
