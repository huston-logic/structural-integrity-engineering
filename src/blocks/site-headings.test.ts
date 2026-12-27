import assert from "node:assert/strict";
import { test } from "node:test";
import { regionHeading } from "./region-heading.ts";
import { standardAndMissionDefinition } from "../site-blocks/standard-and-mission/definition.ts";

test("the standard and mission section is known by the heading that names it", () => {
  const content = { standard: { heading: "  One  Standard " }, mission: { heading: "Our mission" } };
  assert.equal(regionHeading({ type: "standard-and-mission", content }, standardAndMissionDefinition, {}), "one standard");
});
