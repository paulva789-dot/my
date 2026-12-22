export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string }
  | { type: "note"; text: string };

export type PostCategory = "Career" | "Back-end" | "Front-end" | "Fundamentals";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: PostCategory;
  blocks: PostBlock[];
};

export const postCategories: PostCategory[] = [
  "Career",
  "Back-end",
  "Front-end",
  "Fundamentals",
];

const posts: Post[] = [
  {
    slug: "building-this-portfolio-field-survey",
    title: "Building this portfolio: a field survey in CSS",
    excerpt:
      "One typeface, two themes, a topographic ground and a contrast script. How the design of this site came together.",
    date: "2026-12-15",
    category: "Front-end",
    blocks: [
      {
        type: "p",
        text: "I rebuilt this portfolio around one idea: a field survey sheet. The ground is a generated topographic map, the colours come from cyanotype blueprints, and a single amber marker points at what matters.",
      },
      { type: "h2", text: "One typeface, hierarchy by width" },
      {
        type: "p",
        text: "Archivo is a variable font with a width axis. Instead of reaching for bold, I make headings wide and labels narrow, and I keep every weight at 600 or below. The hierarchy still reads in greyscale, which is a good test of whether it is real.",
      },
      {
        type: "code",
        language: "css",
        code: `h1 {
  font-stretch: 118%;
  font-weight: 600;
}

.timeline-year {
  font-stretch: 84%;
  font-weight: 500;
}`,
      },
      { type: "h2", text: "Themes are just custom properties" },
      {
        type: "p",
        text: "Every colour comes from a token. Dark is the default and light is a class on `body`, so switching theme changes a few dozen variables and nothing else.",
      },
      {
        type: "code",
        language: "css",
        code: `:root,
body.dark {
  --bg: #070d1a;
  --ink: #f1f5ff;
  --accent: #62a4ff;
}

body.light {
  --bg: #f4f7fc;
  --ink: #0b1327;
  --accent: #00419c;
}`,
      },
      { type: "h2", text: "Contrast is measured, not guessed" },
      {
        type: "p",
        text: "I wrote a small script that reads both token sets and measures every text and surface pairing against the WCAG 4.5:1 ratio. All 84 pairs pass, and the lowest is 4.52. The first draft of the light theme failed on the green success text, and the script caught it before anyone else did.",
      },
      { type: "h2", text: "The photo as the hero" },
      {
        type: "p",
        text: "The portrait is a full-bleed image faded out with `mask-image`, so my name sits on clean background while the photo reads behind it. On phones the same photo becomes a banner above the text. One image, two layouts, no duplicate asset.",
      },
    ],
  },
  {
    slug: "nextjs-or-vite-how-i-choose",
    title: "Next.js or Vite? How I choose for each project",
    excerpt:
      "I use both. The choice is rarely about taste and almost always about who needs to see the page, and when.",
    date: "2026-12-08",
    category: "Front-end",
    blocks: [
      {
        type: "p",
        text: "People ask which one I prefer. I use both, and the choice is rarely about taste. It comes down to one question.",
      },
      {
        type: "h2",
        text: "The question I ask first",
      },
      {
        type: "p",
        text: "Does a search engine, or a stranger with a link, need to see this page without logging in? If yes, the page should arrive as finished HTML. If no, a client-side app is simpler and faster to build.",
      },
      { type: "h2", text: "When I pick Next.js" },
      {
        type: "p",
        text: "For public pages that must be found, shared with a preview, or load quickly on a weak connection. Travesía, Fleuri’s Golden Treats, Satin Dreams Alive and LG World Travels are all Next.js, because their public pages benefit from rendering on the server.",
      },
      { type: "h2", text: "When I pick Vite and React" },
      {
        type: "p",
        text: "For tools people use once they are in. My Netflix client tracker and my book tracker are Vite and React apps: nothing in them needs a search engine, so a static bundle and a very fast dev server are all I want. This portfolio is the same, with one serverless function behind the contact form.",
      },
      { type: "h2", text: "A short checklist" },
      {
        type: "list",
        items: [
          "Needs to be found through search: Next.js.",
          "Needs a different social preview for each page: Next.js.",
          "Lives behind a login: Vite and React.",
          "Mostly static, with one or two API calls: Vite, plus a serverless function.",
        ],
      },
      {
        type: "note",
        text: "Whichever you choose, keep the data layer separate from the interface. Then changing your mind later takes a week, not a rewrite.",
      },
    ],
  },
  {
    slug: "cors-and-caching-in-plain-words",
    title: "CORS and caching in plain words",
    excerpt:
      "Two ideas from my networking courses that only made sense once I broke them in a real project.",
    date: "2026-11-17",
    category: "Fundamentals",
    blocks: [
      {
        type: "p",
        text: "My web and networking courses gave me the vocabulary. Two ideas, CORS and caching, only made sense once I broke them in a real project.",
      },
      { type: "h2", text: "CORS is the browser asking permission" },
      {
        type: "p",
        text: "A browser will not let a page on one origin read a response from another origin unless that server says it may. The server is not blocking anyone. It is telling the browser who is allowed to read the answer. That is why curl and Postman never complain: they are not browsers.",
      },
      {
        type: "p",
        text: "When a request sends JSON or an `Authorization` header, the browser first sends a preflight `OPTIONS` request to ask whether the real one is allowed. Your server has to answer it.",
      },
      {
        type: "code",
        language: "js",
        code: `import cors from "cors";

app.use(
  cors({
    origin: ["https://app.example.com"],
    credentials: true,
  }),
);`,
      },
      {
        type: "p",
        text: "Two rules cost me an afternoon. A wildcard `*` origin cannot be combined with credentials, and the allowed origin must match exactly, including `https` and the port.",
      },
      { type: "h2", text: "Caching is a contract about time" },
      {
        type: "p",
        text: "Every response can say how long it may be reused, using the `Cache-Control` header. Three patterns cover most of what I build:",
      },
      {
        type: "list",
        items: [
          "`public, max-age=31536000, immutable` for files whose names include a content hash, like the JavaScript Vite builds. They never change, so keep them for a year.",
          "`no-cache` for the HTML page. It may be stored, but it must be checked first, so a new deploy shows up straight away.",
          "An `ETag` on anything else, so the browser can ask whether it changed and get a tiny 304 reply instead of the whole file.",
        ],
      },
      {
        type: "note",
        text: "Hosts like Vercel set sensible headers for static files, but your own API will not unless you set them on purpose.",
      },
    ],
  },
  {
    slug: "offline-first-book-tracker",
    title: "Offline-first without the pain: lessons from my book tracker",
    excerpt:
      "Readers lose signal in the places they read. How I queue writes, replay them safely and keep the user informed.",
    date: "2026-11-10",
    category: "Front-end",
    blocks: [
      {
        type: "p",
        text: "My book tracker lets you scan an ISBN barcode, add the book to your shelf and update your progress. People read on buses, in queues and in places with poor signal, so it has to keep working without a connection.",
      },
      { type: "h2", text: "Reads: let the cache do the work" },
      {
        type: "p",
        text: "TanStack Query keeps every response and serves it again instantly. With a persisted cache, the shelf opens with the last known data, then refreshes quietly once the network is back. Reading offline is nearly free.",
      },
      { type: "h2", text: "Writes: put them in a queue" },
      {
        type: "p",
        text: "Writing is the hard part. When the request cannot be sent, I save it locally and replay it later. The queue stops at the first failure so the order is never scrambled.",
      },
      {
        type: "code",
        language: "ts",
        code: `type PendingWrite = { id: string; payload: unknown };

const KEY = "pending-writes";

const read = (): PendingWrite[] =>
  JSON.parse(localStorage.getItem(KEY) ?? "[]");

const save = (queue: PendingWrite[]) =>
  localStorage.setItem(KEY, JSON.stringify(queue));

export function enqueue(write: PendingWrite) {
  save([...read(), write]);
}

export async function flush(send: (w: PendingWrite) => Promise<void>) {
  const queue = read();
  while (queue.length > 0) {
    try {
      await send(queue[0]);
      queue.shift();
      save(queue);
    } catch {
      break; // still offline, try again later
    }
  }
}

window.addEventListener("online", () => flush(sendToServer));`,
      },
      { type: "h2", text: "Rules that keep the queue honest" },
      {
        type: "list",
        items: [
          "Give every write an id created on the device, so replaying it twice cannot create two copies.",
          "Replay in order, and stop at the first network error instead of skipping ahead.",
          "Decide the conflict rule up front. Mine is last write wins, using an `updatedAt` timestamp, which is enough for a personal shelf.",
          "Tell the user. A small “Saved on this device, will sync soon” message removes the doubt.",
        ],
      },
    ],
  },
  {
    slug: "design-the-schema-before-the-routes",
    title: "Design the Prisma schema before the routes",
    excerpt:
      "Why I open the schema file first, and how a few lines of relations settle questions that would otherwise surface halfway through a route.",
    date: "2026-11-03",
    category: "Back-end",
    blocks: [
      {
        type: "p",
        text: "When I started the Travesía back end, I was tempted to open an editor and write routes. I am glad I opened the Prisma schema instead.",
      },
      { type: "h2", text: "Relations tell you what the app is" },
      {
        type: "p",
        text: "Writing models forces answers to questions you would otherwise meet halfway through a route. Can a trail exist without a region? What happens to its reviews when it is deleted? Can one person review the same trail twice?",
      },
      {
        type: "code",
        language: "prisma",
        code: `model Trail {
  id        String   @id @default(cuid())
  name      String
  region    Region   @relation(fields: [regionId], references: [id])
  regionId  String
  reviews   Review[]
  createdAt DateTime @default(now())

  @@index([regionId])
}

model Review {
  id       String @id @default(cuid())
  rating   Int
  body     String
  trail    Trail  @relation(fields: [trailId], references: [id], onDelete: Cascade)
  trailId  String
  author   User   @relation(fields: [authorId], references: [id])
  authorId String

  @@unique([trailId, authorId])
}

// Region and User omitted for brevity`,
      },
      { type: "h2", text: "What the schema already decides" },
      {
        type: "list",
        items: [
          "`onDelete: Cascade` removes a trail’s reviews when the trail goes, so no route has to remember to.",
          "`@@unique([trailId, authorId])` allows one review per person per trail, enforced by the database even if a bug slips past the code.",
          "`@@index([regionId])` keeps the “trails in this region” query fast as the table grows.",
        ],
      },
      { type: "h2", text: "Then the routes get boring" },
      {
        type: "p",
        text: "Which is the goal. With the schema settled, each Express module becomes a thin layer: validate the body, call Prisma, return the result. Eleven modules followed that pattern, so the eleventh took a fraction of the time the first one did.",
      },
      {
        type: "note",
        text: "Change the schema with a migration, for example `npx prisma migrate dev --name add-reviews`, and never by editing the database by hand.",
      },
    ],
  },
  {
    slug: "validate-express-requests-with-zod",
    title: "Validating every Express request with Zod",
    excerpt:
      "One schema checks the data at run time and types it for TypeScript. A small middleware keeps bad input out of your handlers.",
    date: "2026-10-20",
    category: "Back-end",
    blocks: [
      {
        type: "p",
        text: "Every request body is a promise someone else made about their data. Validation turns that promise into something you can check before it reaches your database.",
      },
      { type: "h2", text: "Describe the shape once" },
      {
        type: "p",
        text: "Zod lets you write the shape of a valid request as a schema. The same schema checks the data while the server runs and gives TypeScript its type, so the two can never drift apart.",
      },
      {
        type: "code",
        language: "ts",
        code: `import { z } from "zod";

export const createTrailSchema = z.object({
  name: z.string().trim().min(3).max(80),
  region: z.string().trim().min(2),
  distanceKm: z.number().positive().max(500),
  difficulty: z.enum(["easy", "moderate", "hard"]),
});

export type CreateTrail = z.infer<typeof createTrailSchema>;`,
      },
      { type: "h2", text: "Turn the schema into middleware" },
      {
        type: "p",
        text: "A small wrapper means no route handler ever has to check its own input. If the body is invalid, the request ends here with a clear message for each field.",
      },
      {
        type: "code",
        language: "ts",
        code: `import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

export const validate =
  (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Invalid request",
        issues: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.body = result.data;
    next();
  };`,
      },
      { type: "h2", text: "Use it on the route" },
      {
        type: "code",
        language: "ts",
        code: `router.post("/trails", requireAuth, validate(createTrailSchema), createTrail);`,
      },
      {
        type: "p",
        text: "Order matters. Authentication comes first, so anonymous callers learn nothing about your schema, then validation, then the handler.",
      },
      { type: "h2", text: "Three habits that paid off" },
      {
        type: "list",
        items: [
          "Trim and normalise inside the schema, for example `z.string().trim()`, so the handler only ever sees clean data.",
          "Return field-level messages, so the client can show each error beside the right input.",
          "Replace `req.body` with the parsed result. Zod drops unknown fields by default, so they never reach Prisma.",
        ],
      },
    ],
  },
  {
    slug: "eight-weeks-full-stack-intern-reeyo",
    title: "Eight weeks as a full-stack intern at Reeyo",
    excerpt:
      "What I built, what I would repeat, and what surprised me during my first engineering internship.",
    date: "2026-10-06",
    category: "Career",
    blocks: [
      {
        type: "p",
        text: "From July to September 2026 I worked as a full-stack web development intern at Reeyo in Cameroon, reporting to the CTO. It was the first time I built software that other people depended on, and it changed how I write code.",
      },
      { type: "h2", text: "What I worked on" },
      {
        type: "p",
        text: "Two things filled most of the eight weeks. The first was Travesía, a hiking platform for Cameroon. On the back end it grew to 16 Prisma models and 11 Express modules, with a JWT guard on protected routes and Zod validating every request body. A Next.js client sits on top.",
      },
      {
        type: "p",
        text: "The second was a rebuild of the Reeyo admin dashboard.",
      },
      { type: "h2", text: "Four things I would repeat" },
      {
        type: "list",
        items: [
          "Read before you write. The fastest way to match a codebase is to spend the first hour reading its routes, models and naming.",
          "Start with the data. Once the schema was right, the routes and the screens mostly wrote themselves.",
          "Keep changes small. A small pull request gets reviewed in minutes, and a large one waits for days.",
          "Ask early, and say what you already tried. A specific question costs your CTO two minutes and saves you two hours.",
        ],
      },
      { type: "h2", text: "What surprised me" },
      {
        type: "p",
        text: "Validation and error handling took more time than the happy path, and they mattered more. A form that fails clearly is worth more than a feature that only works when everything goes right.",
      },
      { type: "h2", text: "What comes next" },
      {
        type: "p",
        text: "I am continuing my BTech at the University of Buea and looking for the next place to build real products. If you are hiring or have a project in mind, the contact page is the quickest way to reach me.",
      },
    ],
  },
];

/** Newest first. */
export const sortedPosts: Post[] = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export default sortedPosts;
