const projects = [
  {
    title: "Travesía Cameroon",
    description:
      "A hiking platform with measured routes across all ten regions of Cameroon — distances, ascent, hazards and permits — plus verified guides you can book and live weather. Seat booking claims capacity in a single conditional statement, so a departure cannot be oversold.",
    image: "/images/travesia.jpg",
    technologies: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Leaflet"],
    github: "https://github.com/paulva789-dot/hiking-platform",
    demo: "https://www.travesiacameroon.site",
  },
  {
    title: "Fleuri’s Golden Treats",
    description:
      "Sales, stock counts, expenses and reports for a pastry and small-chops business in Buea. It works with no network: entries are written to the phone first and retried when it returns, each carrying a client id so a dropped connection never records a sale twice.",
    image: "/images/fleuris.jpg",
    technologies: ["Next.js", "TypeScript", "Drizzle ORM", "Neon Postgres", "Tailwind CSS"],
    github: "https://github.com/paulva789-dot/fleuris-golden-treats",
    demo: "https://fleuris-golden-treats.vercel.app",
  },
  {
    title: "Satin Dreams Alive",
    description:
      "A sales, stock and profit tracker for a satin clothing business: orders, stock and restocking, customers who owe money, expenses and reports, priced in FCFA with MoMo, Orange Money and cash. The live demo runs on sample data kept in your browser.",
    image: "/images/satin.jpg",
    technologies: ["Next.js", "TypeScript", "Supabase", "TanStack Query", "Tailwind CSS"],
    github: "https://github.com/paulva789-dot/satin-dreams-tracker",
    demo: "https://satin-dreams-tracker.vercel.app",
  },
  {
    title: "LG World Travels",
    description:
      "A bilingual booking site for a Cameroonian travel agency running group trips out of Douala and Buea. Filter by destination, month and price ceiling, see the seats left, and reserve with a deposit from a phone.",
    image: "/images/lgtravel.jpg",
    technologies: ["Next.js", "TypeScript"],
    github: "https://github.com/paulva789-dot/lg-world-travels",
    demo: "https://lg-world-travels.vercel.app",
  },
  {
    title: "Netflix Client Tracker",
    description:
      "A payments board for the clients of shared Netflix and Prime Video accounts: who has paid, who is owing and who is overdue, per account and per month, with expected against collected and the profit left after the subscription cost.",
    image: "/images/netflix.jpg",
    technologies: ["React", "TypeScript", "Vite", "Firebase", "Zustand", "Tailwind CSS"],
    github: "https://github.com/paulva789-dot/netflix-client-tracker",
    demo: "https://netflix-client-tracker.vercel.app",
  },
  {
    title: "Reeyo Admin Dashboard",
    description:
      "The operations console for the Reeyo delivery platform, rebuilt with the CTO during my internship: Super Admin controls, vendor and rider approvals with document checks, delivery zones for the ten regions, analytics and vendor wallets, in French and English.",
    image: "/images/reeyo.jpg",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/paulva789-dot/Reeyo-AdminPanel",
    demo: "https://reeyo-admin-panel-rho.vercel.app",
  },
  {
    title: "Book Tracker",
    description:
      "A staff app for running a library: register books by title search or ISBN barcode, check them out and in with one click, and spot overdue loans before they pile up. It keeps working offline and syncs when the connection returns.",
    image: "/images/booktrack.jpg",
    technologies: ["React", "TypeScript", "Vite", "Supabase", "TanStack Query", "Tailwind CSS"],
    github: "https://github.com/paulva789-dot/book-tracking-website",
    demo: "https://book-tracking-website-ten.vercel.app",
  },
  {
    title: "Samco Paper Company",
    description:
      "A marketing site for a Cameroonian paper merchant running five sales depots and a conversion factory, with a contact form that routes each enquiry to the right branch.",
    image: "/images/samco.jpg",
    technologies: ["React", "TypeScript", "Vite", "Express"],
    github: "https://github.com/paulva789-dot/samco_paper",
    demo: "https://samcopapercompanyltd.vercel.app",
  },
  {
    title: "Portfolio Website",
    description:
      "This site — a survey-sheet portfolio with generated topographic contours, one variable typeface carrying hierarchy on the width axis, and light and dark themes that both pass WCAG AA.",
    image: "/images/portfolio.jpg",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    github: "https://github.com/paulva789-dot/my",
    demo: "https://portfolio-paul-eloundou.vercel.app",
  },
];

export default projects;
