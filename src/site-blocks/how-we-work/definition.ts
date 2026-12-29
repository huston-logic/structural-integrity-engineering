import { defineBlock } from "../../blocks/schema.ts";
import { ownReveals } from "../motion.ts";

export const howWeWorkDefinition = defineBlock({
  type: "how-we-work",
  title: "How we work",
  description: "A heading and a numbered list of steps in two columns, then a second heading with a paragraph under a divider.",
  source: "site",
  buttons: "row",
  fields: {
    heading: { kind: "text", label: "Heading", max: 40 },
    steps: {
      kind: "list",
      label: "Steps",
      itemWord: "Step",
      min: 2,
      max: 8,
      of: {
        kind: "object",
        label: "Step",
        fields: {
          title: { kind: "text", label: "Title", max: 50 },
          body: { kind: "text", label: "Text", max: 240 },
        },
      },
    },
    where: {
      kind: "object",
      label: "Closing note under the steps",
      fields: {
        heading: { kind: "text", label: "Heading", max: 40 },
        body: { kind: "text", label: "Paragraph", max: 320 },
      },
    },
  },
  variants: [
    { name: "dusk", description: "Steps in two columns with fading dividers; the number is amber. On the page's dusk color." },
    { name: "deep", description: "The same on the deeper band color, for a page whose section before it is dusk." },
  ],
  placement: { position: "any", maxPerPage: 1, rhythm: "none" },
  motion: ownReveals,
  example: {
    heading: "How we work",
    steps: [
      { title: "Share your plans", body: "Send drawings, sketches or site photos. We review the scope and ask the right questions." },
      { title: "Scope and quote", body: "You get a clear proposal with deliverables, pricing and schedule." },
    ],
    where: { heading: "Where we work", body: "Currently serving Colorado and Alaska. Need help in another state? We can seek licensure and handle local requirements so your schedule stays intact." },
  },
});
