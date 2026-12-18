export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
};

const services: ServiceItem[] = [
  {
    title: "Web development",
    description: "Modern responsive websites using React and TypeScript.",
    icon: "fas fa-code",
  },
  {
    title: "Mobile apps",
    description: "Cross-platform mobile applications using Flutter.",
    icon: "fas fa-mobile-alt",
  },
  {
    title: "UI/UX design",
    description: "Clean and modern interface designs.",
    icon: "fas fa-paint-brush",
  },
  {
    title: "Back-end development",
    description: "REST APIs with Node.js and Express, backed by PostgreSQL, Prisma or Supabase.",
    icon: "fas fa-database",
  },
];

export default services;