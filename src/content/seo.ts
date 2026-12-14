import business from "./business.json" with { type: "json" };

/**
 * Titles and meta descriptions of the pages that are not page files. Every page in src/content/pages/ carries its own
 * title and description in its file; this is the one noindex page that is still a route (the thank-you page). Its text is
 * the copy deck's "After sending" line (src/lib/seo.test.ts checks it). It reads the business name from business.json, not from
 * site.config.ts: the contact form (a client component) reads this module, and no browser file may carry site.config.ts.
 */
const name = business.name;
const withName = (headline: string) => `${headline} | ${name}`;

export type SeoEntry = {
  title: string;
  description: string;
};

export const seo = {
  thanks: {
    title: withName("Thanks"),
    description: "Your request is in, and Dylan will reply soon.",
  },
} as const satisfies Record<string, SeoEntry>;

export type SeoKey = keyof typeof seo;
