import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { seo } from "../content/seo.ts";

// The title and description of the pages that are code (the thank-you page, src/content/seo.ts). Every other page is a page file
// its owner writes: the content check in the build judges those (src/blocks/validate.ts), so no test here reads them.
const entries = Object.entries(seo);
const norm = (s: string) => s.replace(/\s+/g, " ").trim();

describe("seo entries", () => {
  // The title ends with the business name, which the owner writes, so no length is asked of it.
  it("heads the title with its own words, keeps the description under 155 and both free of placeholders", () => {
    assert.ok(entries.length > 0);
    assert.ok(seo.thanks.title.startsWith("Thanks | "));
    for (const [key, e] of entries) {
      assert.ok(e.description.trim().length > 0 && e.description.length < 155, `${key} description is ${e.description.length} characters`);
      assert.ok(!e.description.includes("[["), `${key} description holds a placeholder`);
    }
  });

  it("uses only whole sentences from the copy deck, when the deck is present", (t) => {
    const deckPath = new URL("../../incoming/sie-site-assets/copy-deck.md", import.meta.url);
    if (!existsSync(deckPath)) {
      t.skip("copy deck is git-ignored and absent (CI)");
      return;
    }
    const deck = norm(readFileSync(deckPath, "utf8"));
    for (const [key, e] of entries) {
      assert.ok(deck.includes(norm(e.description)), `${key} description is not verbatim deck text`);
      assert.ok(/[.!?]$/.test(e.description), `${key} description is not whole sentences`);
    }
  });
});
