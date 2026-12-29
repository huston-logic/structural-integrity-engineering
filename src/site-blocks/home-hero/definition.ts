import { defineBlock } from "../../blocks/schema.ts";
import { ownReveals } from "../motion.ts";

export const homeHeroDefinition = defineBlock({
  type: "home-hero",
  title: "Home hero",
  description: "The home page's first screen: a centered headline, a line under it and a button, in the sky of a dusk photo.",
  source: "site",
  buttons: { none: "The photo is cropped around one button in its sky." },
  fields: {
    title: { kind: "text", label: "Headline", max: 60, help: "The page's one main heading." },
    intro: { kind: "text", label: "Line under the headline", max: 200 },
    action: { kind: "action", label: "Button", labelMax: 30, required: false },
    photo: { kind: "image", phoneCopy: true, shape: "4:5", label: "Photo", help: "The dusk house photo. The layout is cropped for this picture, so keep it." },
  },
  variants: [{ name: "default", description: "Centered text over the photo's sky." }],
  placement: { position: "first", maxPerPage: 1, rhythm: "none" },
  motion: ownReveals,
  example: {
    title: "Strength you can build on.",
    intro: "Structural engineering for homes, low-rise commercial buildings and glazing systems in Colorado and Alaska.",
    action: { label: "Request a quote", href: "/contact-us" },
    photo: {
      src: "/images/dusk-home.jpg",
      alt: "A modern two-story house with a white upper floor, wood soffits and glass walls, lit from inside at dusk above a snowy slope.",
    },
  },
});
