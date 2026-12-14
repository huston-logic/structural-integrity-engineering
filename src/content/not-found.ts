import { siteConfig } from "./site";

/** The 404 page's copy. Its own module: `contact.ts` is read by the contact form in the browser, which must not load `site.ts` (and with it all of site.config.ts). */
export const notFound = {
  title: `Page not found | ${siteConfig.name}`,
  heading: "Page not found",
  body: "That page isn't here. The link may be old or mistyped. Head back home, or request a quote.",
  homeLabel: "Back to home",
};
