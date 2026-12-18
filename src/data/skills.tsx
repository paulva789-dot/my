import type { IconType } from "react-icons";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaMobileAlt,
  FaPython,
  FaJava,
  FaCode,
  FaGitAlt,
  FaGithub,
  FaFire,
  FaDatabase,
  FaFigma,
  FaLinux,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiVercel,
  SiSupabase,
  SiPostgresql,
  SiVite,
  SiPrisma,
  SiExpress,
} from "react-icons/si";

export type SkillItem = {
  name: string;
  level?: number;
  description?: string;
  icon?: IconType;
};

export const skillSections = {
  programming: [
    {
      name: "TypeScript",
      description: "Typed APIs, shared types across client and server",
      icon: SiTypescript,
    },
    {
      name: "JavaScript",
      description: "ES6+, async, the DOM and browser APIs",
      icon: FaJs,
    },
    {
      name: "React",
      description: "Components, hooks, state and data fetching",
      icon: FaReact,
    },
    {
      name: "Next.js",
      description: "App Router, server rendering, API routes",
      icon: SiNextdotjs,
    },
    {
      name: "Node.js and Express",
      description: "Layered REST APIs, JWT auth, Zod validation",
      icon: SiExpress,
    },
    {
      name: "HTML5",
      description: "Semantic structure, accessibility, SEO",
      icon: FaHtml5,
    },
    {
      name: "CSS3",
      description: "Flexbox, Grid, custom properties, theming",
      icon: FaCss3Alt,
    },
    {
      name: "Flutter",
      description: "Cross-platform mobile development",
      icon: FaMobileAlt,
    },
    {
      name: "Python",
      description: "Automation, data structures, OOP",
      icon: FaPython,
    },
    {
      name: "Java",
      description: "Object-oriented programming",
      icon: FaJava,
    },
  ] as SkillItem[],
  tools: [
    { name: "Git", icon: FaGitAlt },
    { name: "GitHub", icon: FaGithub },
    { name: "Vite", icon: SiVite },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Prisma", icon: SiPrisma },
    { name: "Supabase", icon: SiSupabase },
    { name: "Firebase", icon: FaFire },
    { name: "MySQL", icon: FaDatabase },
    { name: "Vercel", icon: SiVercel },
    { name: "Figma", icon: FaFigma },
    { name: "VS Code", icon: FaCode },
    { name: "Linux", icon: FaLinux },
  ] as SkillItem[],
  proficiency: [
    { name: "React", level: 90 },
    { name: "TypeScript", level: 88 },
    { name: "HTML5 and CSS3", level: 92 },
    { name: "Next.js", level: 82 },
    { name: "Node.js and Express", level: 78 },
    { name: "PostgreSQL", level: 75 },
    { name: "Flutter", level: 70 },
    { name: "Python", level: 70 },
  ] as SkillItem[],
  learning: [
    {
      name: "React Native",
      description: "Taking the React model to native mobile.",
    },
    {
      name: "Docker",
      description: "Reproducible environments and container deployment.",
    },
    {
      name: "Testing and CI",
      description: "Automated tests and checks on every pull request.",
    },
    {
      name: "Artificial Intelligence",
      description: "Machine learning and intelligent systems.",
    },
  ] as SkillItem[],
};
