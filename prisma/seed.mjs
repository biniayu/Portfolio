import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const INITIAL_PROJECTS = [
  {
    slug: "das-kiray",
    title: "Das Kiray",
    category: "SaaS & Marketplaces",
    status: "LIVE",
    summary:
      "Rental operations software for Ethiopian event-equipment businesses, handling bookings, stock tracking, dispatch, returns, inspections, and deposits in one workflow.",
    techStack: "React, Vite, Tailwind, Node.js, Express, PostgreSQL, Prisma, Redis",
    liveUrl: "https://das-kiray.vercel.app",
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 1,
  },
  {
    slug: "euee-prep",
    title: "EUEE Prep",
    category: "SaaS & Marketplaces",
    status: "LIVE",
    summary:
      "Study and practice platform for Grade 12 students preparing for Ethiopia’s university entrance exam—bringing mock exams, study plans, lessons, and progress tracking together.",
    techStack: "React, Vite, Tailwind, Node.js, Express, PostgreSQL",
    liveUrl: "https://euee-six.vercel.app",
    repoUrl: "https://github.com/biniayu",
    isFeatured: true,
    isVisible: true,
    sortOrder: 2,
  },
  {
    slug: "realest",
    title: "realest",
    category: "SaaS & Marketplaces",
    status: "WIP",
    summary:
      "B2B coordination platform for Ethiopian real-estate agencies and developers—unifying shared inventory, broker referrals, reservations, and transaction tracking.",
    techStack: "React, Tailwind, Node.js, Express, PostgreSQL, Prisma",
    liveUrl: "https://realest-plum.vercel.app/",
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 3,
  },
  {
    slug: "shelf-wars",
    title: "Shelf Wars (mata)",
    category: "SaaS & Marketplaces",
    status: "LIVE",
    summary:
      "Product-discovery marketplace where merchants bid transparently for category placement and shoppers browse a live-ranked shelf.",
    techStack: "React, Vite, Tailwind, Node.js, Express, PostgreSQL, Prisma, Socket.IO",
    liveUrl: "https://shelfwar.vercel.app",
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 4,
  },
  {
    slug: "sabi",
    title: "Sabi",
    category: "SaaS & Marketplaces",
    status: "LIVE",
    summary:
      "Multi-feature full-stack car rental management software built during my internship at Allyah Software—covering fleet availability, bookings, and rental operations.",
    techStack: "Next.js, React, Tailwind, Full-Stack",
    liveUrl: null,
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 5,
  },
  {
    slug: "pgarena",
    title: "pgArena",
    category: "Dev & AI",
    status: "LIVE",
    summary:
      "Interactive PostgreSQL learning platform where developers practice security and query optimization inside real hands-on scenarios instead of passive tutorials.",
    techStack: "React, TypeScript, Vite, PGlite / PostgreSQL Wasm, Express",
    liveUrl: "https://pgarena.vercel.app",
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 6,
  },
  {
    slug: "shifted",
    title: "Shifted",
    category: "Dev & AI",
    status: "LIVE",
    summary:
      "Lets car owners preview realistic modifications directly on photos of their own vehicles before spending money or committing to changes.",
    techStack: "React, Vite, Tailwind, Node.js, Express, PostgreSQL, Prisma, Gemini",
    liveUrl: "https://shifted-tau.vercel.app",
    repoUrl: null,
    isFeatured: false,
    isVisible: true,
    sortOrder: 7,
  },
  {
    slug: "voiceflow",
    title: "VoiceFlow",
    category: "Dev & AI",
    status: "WIP",
    summary:
      "X/Twitter creator growth analytics that breaks down a creator’s own voice, hooks, and topics to explain what performs and sharpen future posts.",
    techStack: "React, TypeScript, Vite, Tailwind, Express, Supabase",
    liveUrl: "https://voiceflow-v2.vercel.app/",
    repoUrl: null,
    isFeatured: false,
    isVisible: true,
    sortOrder: 8,
  },
  {
    slug: "nuro",
    title: "NURO",
    category: "Games & Worlds",
    status: "LIVE",
    summary:
      "Persistent multiplayer life simulation set in an Ethiopian-inspired city, centered on community, work, commerce, and a living economy.",
    techStack: "React, Phaser, Tailwind, Node.js, Express, Socket.IO, PostgreSQL, Prisma",
    liveUrl: "https://nuro-henna.vercel.app",
    repoUrl: null,
    isFeatured: true,
    isVisible: true,
    sortOrder: 9,
  },
  {
    slug: "word-trail",
    title: "Word Trail (game)",
    category: "Games & Worlds",
    status: "LIVE",
    summary:
      "Vocabulary game built around contextual clues, word choices, confidence ratings, and evidence-based feedback to support deeper learning and research.",
    techStack: "React, Vite, JavaScript, Vitest",
    liveUrl: "https://game-lyart-xi.vercel.app",
    repoUrl: null,
    isFeatured: false,
    isVisible: true,
    sortOrder: 10,
  },
  {
    slug: "bina",
    title: "bina.",
    category: "Web",
    status: "LIVE",
    summary:
      "Developer and studio showcase focused on custom web design and tailored client builds rather than recycled templates.",
    techStack: "React, Vite, Tailwind, Framer Motion",
    liveUrl: "https://bina-nu.vercel.app",
    repoUrl: null,
    isFeatured: false,
    isVisible: true,
    sortOrder: 11,
  },
  {
    slug: "agency",
    title: "agency",
    category: "Web",
    status: "LIVE",
    summary:
      "Collection of static local-business web demos—salon, restaurant, yoga, and plumbing—built with intentional typography and layout craft.",
    techStack: "HTML, CSS, JavaScript",
    liveUrl: "https://hairsalon-zeta.vercel.app",
    repoUrl: null,
    isFeatured: false,
    isVisible: true,
    sortOrder: 12,
  },
];

async function main() {
  for (const project of INITIAL_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
  }
  console.log(`Seeded ${INITIAL_PROJECTS.length} projects.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
