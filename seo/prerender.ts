/**
 * Build step: writes a real HTML file for every page and blog post.
 *
 * The site is a single-page React app, so without this every URL serves the
 * same index.html. Link previews (LinkedIn, WhatsApp, X) never run JavaScript,
 * and search engines index it later. Each generated file gets its own title,
 * description, canonical URL, preview tags and readable content. React then
 * replaces that content as soon as the app loads.
 *
 * It also writes sitemap.xml and robots.txt, so they can never go stale.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import posts from "../src/data/posts.ts";
import type { Post, PostBlock } from "../src/data/posts.ts";

/** Change this one value (or set SITE_URL) when the site moves to its own domain. */
export const SITE_URL = (
  process.env.SITE_URL ?? "https://portfolio-paul-eloundou.vercel.app"
).replace(/\/$/, "");

const SITE_NAME = "Paul Sale Eloundou";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const OG_IMAGE_ALT =
  "Paul Sale Eloundou, computer engineer and software developer, on a blue topographic background.";

type Route = {
  path: string;
  /** Full browser-tab title. Matches what useDocumentTitle sets in the app. */
  title: string;
  description: string;
  heading: string;
  /** Extra HTML for the readable fallback. */
  body?: string;
  post?: Post;
};

const pages: Route[] = [
  {
    path: "/",
    title: `${SITE_NAME} | Computer engineer and software developer`,
    description:
      "Paul Sale Eloundou is a computer engineering student at the University of Buea and a full-stack developer building web and mobile products with React, Next.js, Node.js and Flutter.",
    heading: "Paul Sale Eloundou, computer engineer and software developer",
  },
  {
    path: "/about",
    title: `About | ${SITE_NAME}`,
    description:
      "About Paul Sale Eloundou: BTech student in computer engineering at the University of Buea and full-stack web developer based in Buea, Cameroon.",
    heading: "About",
  },
  {
    path: "/skills",
    title: `Skills | ${SITE_NAME}`,
    description:
      "Languages, frameworks and tools Paul Sale Eloundou works with: TypeScript, React, Next.js, Node.js and Express, PostgreSQL, Prisma, Supabase, Firebase and Flutter.",
    heading: "Skills",
  },
  {
    path: "/projects",
    title: `Projects | ${SITE_NAME}`,
    description:
      "Selected projects by Paul Sale Eloundou, including Travesía Cameroon, Fleuri’s Golden Treats, a Netflix client tracker and an offline-first book tracker.",
    heading: "Projects",
  },
  {
    path: "/experience",
    title: `Experience | ${SITE_NAME}`,
    description:
      "Experience of Paul Sale Eloundou: full-stack web development intern at Reeyo, computer science tutor, web development intern and BTech studies at the University of Buea.",
    heading: "Experience",
  },
  {
    path: "/blog",
    title: `Blog | ${SITE_NAME}`,
    description:
      "Notes on building web products: lessons from an internship at Reeyo, back-end and interface design, and web fundamentals.",
    heading: "Blog",
  },
  {
    path: "/services",
    title: `Services | ${SITE_NAME}`,
    description:
      "Web development, mobile apps, UI/UX design and back-end development by Paul Sale Eloundou.",
    heading: "Services",
  },
  {
    path: "/contact",
    title: `Contact | ${SITE_NAME}`,
    description:
      "Contact Paul Sale Eloundou about internships, freelance projects or team roles. Based in Buea, Cameroon, and available for remote work.",
    heading: "Contact",
  },
];

// ---------- HTML helpers ----------

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** `like this` becomes inline code, everything else is escaped text. */
const inline = (text: string) =>
  text
    .split("`")
    .map((part, i) => (i % 2 === 1 ? `<code>${escape(part)}</code>` : escape(part)))
    .join("");

const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

function blockHtml(block: PostBlock): string {
  switch (block.type) {
    case "h2":
      return `<h2>${escape(block.text)}</h2>`;
    case "p":
      return `<p>${inline(block.text)}</p>`;
    case "note":
      return `<aside class="post-note">${inline(block.text)}</aside>`;
    case "list":
      return `<ul>${block.items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
    case "code":
      return `<div class="code-block"><pre><code>${escape(block.code)}</code></pre></div>`;
  }
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  alternateName: "Paulo Eloundou",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  jobTitle: "Software developer",
  email: "mailto:pauloeloundou@icloud.com",
  address: { "@type": "PostalAddress", addressLocality: "Buea", addressCountry: "CM" },
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Buea" },
  knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "Flutter"],
  sameAs: [
    "https://github.com/paulva789-dot",
    "https://www.instagram.com/mfeguesale",
    "https://www.tiktok.com/@big.paulo19",
  ],
};

function head(route: Route): string {
  const url = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
  const type = route.post ? "article" : "website";
  const tags = [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(route.title)}" />`,
    `<meta name="twitter:description" content="${escape(route.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    jsonLd(person),
  ];

  if (route.post) {
    tags.push(
      `<meta property="article:published_time" content="${route.post.date}" />`,
      `<meta property="article:section" content="${escape(route.post.category)}" />`,
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: route.post.title,
        description: route.post.excerpt,
        datePublished: route.post.date,
        url,
        image: OG_IMAGE,
        author: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
      }),
    );
  }

  return tags.join("\n    ");
}

const siteNav = `<nav class="prerender-nav" aria-label="Site"><ul>${pages
  .map((page) => `<li><a href="${page.path}">${escape(page.heading.split(",")[0])}</a></li>`)
  .join("")}</ul></nav>`;

function body(route: Route): string {
  if (route.post) {
    const post = route.post;
    return `<section class="page article prerender"><p class="post-meta">${escape(post.category)} — ${post.date}</p><h1>${escape(post.title)}</h1><p class="article-lede">${escape(post.excerpt)}</p><div class="post-body">${post.blocks.map(blockHtml).join("")}</div><p><a href="/blog">Back to the blog</a></p>${siteNav}</section>`;
  }

  return `<section class="page prerender"><h1>${escape(route.heading)}</h1><p class="section-text">${escape(route.description)}</p>${route.body ?? ""}${siteNav}</section>`;
}

// ---------- routes ----------

function routes(): Route[] {
  const blogList = `<ul class="prerender-list">${posts
    .map(
      (post) =>
        `<li><a href="/blog/${post.slug}">${escape(post.title)}</a><p>${escape(post.excerpt)}</p></li>`,
    )
    .join("")}</ul>`;

  return [
    ...pages.map((page) => (page.path === "/blog" ? { ...page, body: blogList } : page)),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      heading: post.title,
      post,
    })),
  ];
}

function sitemap(all: Route[]): string {
  const urls = all.map((route) => {
    const loc = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
    const lastmod = route.post ? `<lastmod>${route.post.date}</lastmod>` : "";
    return `  <url><loc>${loc}</loc>${lastmod}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

const robots = () =>
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

// ---------- plugin ----------

const HEAD = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const ROOT = '<div id="root"></div>';

export function prerender(): Plugin {
  let outDir = "dist";

  return {
    name: "portfolio-prerender",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, "index.html"), "utf-8");
      if (!HEAD.test(template) || !template.includes(ROOT)) {
        throw new Error("prerender: index.html is missing the seo markers or the root div");
      }

      const all = routes();
      for (const route of all) {
        const html = template
          .replace(HEAD, `<!-- seo:start -->\n    ${head(route)}\n    <!-- seo:end -->`)
          .replace(ROOT, `<div id="root">${body(route)}</div>`);

        const dir = path.join(outDir, route.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "index.html"), html);
      }

      writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(all));
      writeFileSync(path.join(outDir, "robots.txt"), robots());
      this.info?.(`prerendered ${all.length} routes`);
    },
  };
}
