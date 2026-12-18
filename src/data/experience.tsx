export type ExperienceItem = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
};

const experience: ExperienceItem[] = [
  {
    year: "Jul – Sep 2026",
    title: "Full-stack web development intern",
    subtitle: "Reeyo · Cameroon",
    description:
      "Eight weeks in the technology team under the CTO, adding one layer of the stack each week. Built Travesía Cameroon end to end — sixteen Prisma models on PostgreSQL, eleven Express route modules behind a JWT guard and Zod validation, and a Next.js client — and rebuilt the Reeyo operations dashboard with the CTO in React, TypeScript and Vite.",
  },
  {
    year: "2025 – 2026",
    title: "React and TypeScript portfolio",
    subtitle: "Front-end developer",
    description:
      "Designing and building a portfolio with its own design system: a generated topographic ground, one variable typeface carrying hierarchy on the width axis, and light and dark themes audited against WCAG AA.",
  },
  {
    year: "2025",
    title: "Computer science tutor",
    subtitle: "MUFEPREC",
    description:
      "Tutored students in programming and technology, helping them understand the concepts behind the code.",
  },
  {
    year: "2024",
    title: "Web development intern",
    subtitle: "Creative Ideas Buea",
    description:
      "Internship in web development, UI/UX design and software development.",
  },
  {
    year: "2023",
    title: "CSSH website",
    subtitle: "Front-end developer",
    description:
      "Designed and developed a modern responsive website using HTML, CSS and JavaScript.",
  },
  {
    year: "2022 – Present",
    title: "Bachelor of Computer Engineering",
    subtitle: "University of Buea · College of Technology",
    description:
      "Software engineering, networking, databases and system development — normalisation and transactions, requirements and UML, HTTP, CORS and caching.",
  },
];

export default experience;
