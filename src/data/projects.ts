import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "01",
    name: "purebloom/",
    description:
      "Full-stack MERN gardening and plant e-commerce storefront with a Node.js and Express backend API, MongoDB database, structured product catalogs across accessories, fertilizers, seeds, indoor and outdoor plants, and flowers, plus image uploads and state management.",
    tags: ["React", "JavaScript", "Node.js", "Express", "MongoDB"],
    links: [
      {
        label: "live demo",
        href: "https://your-purebloom-live-url.vercel.app",
        external: true,
      },
      {
        label: "view code",
        href: "https://github.com/abhishek-29-dev/purebloom",
        external: true,
      },
    ],
  },
  {
    id: "02",
    name: "expense-tracker/",
    description:
      "Full-stack MERN expense tracker with JWT authentication, REST APIs, and persistent MongoDB storage. Track budgets across currencies, view spending breakdowns, and sync expenses across devices. Frontend deployed on Vercel, backend API hosted on Render.",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT"],
    links: [
      {
        label: "live demo",
        href: "https://expense-tracker-abhi-64da.vercel.app",
        external: true,
      },
      {
        label: "view code",
        href: "https://github.com/abhishek-29-dev/expense-tracker",
        external: true,
      },
    ],
  },
  {
    id: "03",
    name: "recipe-finder/",
    description:
      "Responsive recipe search with debounced input, a card grid and a detail modal, powered by TheMealDB API. Favorites built with React state, plus loading skeletons and clear empty and error states so slow or failed requests don't leave users stuck.",
    tags: ["React", "JavaScript", "Tailwind CSS", "TheMealDB API"],
    links: [
      {
        label: "live demo",
        href: "https://recipe-finder-abhi-64da.vercel.app",
        external: true,
      },
      {
        label: "view code",
        href: "https://github.com/abhishek-29-dev/recipe-finder",
        external: true,
      },
    ],
  },
  {
    id: "04",
    name: "terminal-portfolio/",
    description:
      "Interactive terminal-style portfolio with a custom command interpreter and full keyboard navigation, hosted on GitHub Pages.",
    tags: ["React", "TypeScript", "Vite", "CSS"],
    links: [
      {
        label: "live site",
        href: "https://abhishek-29-dev.github.io/abhishek-portfolio/",
        external: true,
      },
      {
        label: "view code",
        href: "https://github.com/abhishek-29-dev/abhishek-portfolio",
        external: true,
      },
    ],
  },
];