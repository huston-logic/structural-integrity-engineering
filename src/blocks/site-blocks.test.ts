import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validateContent } from "./validate.ts";
import type { Context } from "./validate.ts";
import { figuresAndReasonsDefinition } from "../site-blocks/figures-and-reasons/definition.ts";
import { homeHeroDefinition } from "../site-blocks/home-hero/definition.ts";
import { photoHeroDefinition } from "../site-blocks/photo-hero/definition.ts";
import { serviceHeroDefinition } from "../site-blocks/service-hero/definition.ts";

const ctx: Context = { repo: { imageExists: () => true, fileExists: () => true }, pages: null };
const check = (def: Parameters<typeof validateContent>[0], content: unknown) => validateContent(def, content, "page.json", ctx);

// Dylan's feedback, Dec 11, 2026: no line drawing on a photo, and no figures on the home page.
describe("site blocks after Dylan's feedback", () => {
  it("figures and reasons works with no figures", () => {
    assert.deepEqual(check(figuresAndReasonsDefinition, { ...figuresAndReasonsDefinition.example, figures: [] }), []);
    assert.deepEqual(check(figuresAndReasonsDefinition, figuresAndReasonsDefinition.example), []);
  });

  it("the photo heroes take no drawing and the home hero no labels", () => {
    const withDrawing = (def: typeof photoHeroDefinition | typeof serviceHeroDefinition, drawing: string) =>
      check(def, { ...def.example, drawing });
    assert.ok(withDrawing(photoHeroDefinition, "services").some((p) => p.includes("drawing")));
    assert.ok(withDrawing(serviceHeroDefinition, "glazing").some((p) => p.includes("drawing")));
    const labels = { cantilever: "Cantilever", clearSpan: "Clear span", wind: "Wind" };
    assert.ok(check(homeHeroDefinition, { ...homeHeroDefinition.example, labels }).some((p) => p.includes("labels")));
  });

  it("no block example makes a time or experience claim", () => {
    for (const def of [figuresAndReasonsDefinition, homeHeroDefinition, photoHeroDefinition, serviceHeroDefinition]) {
      assert.doesNotMatch(JSON.stringify(def.example), /48|two business days|10 years|years/);
    }
  });
});
