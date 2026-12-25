import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "SaaS & Marketplaces",
  "Dev & AI",
  "Games & Worlds",
  "Web",
] as const;

export const PROJECT_STATUSES = ["LIVE", "WIP", "ARCHIVED"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine(
    (val) => {
      if (val === null) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "URL must start with http:// or https://" }
  );

export function slugifyTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export const projectInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(80, "Title is too long"),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((val) => (val ? slugifyTitle(val) : "")),
  category: z.enum(PROJECT_CATEGORIES),
  status: z.enum(PROJECT_STATUSES).default("LIVE"),
  summary: z
    .string()
    .trim()
    .min(10, "Summary should be at least 10 characters")
    .max(420, "Keep summary concise (under 420 characters)"),
  techStack: z
    .string()
    .trim()
    .min(2, "List at least one technology")
    .max(240, "Tech stack string is too long"),
  liveUrl: optionalUrlSchema,
  repoUrl: optionalUrlSchema,
  isFeatured: z.boolean().default(false),
  isVisible: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
