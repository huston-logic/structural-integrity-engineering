import { expect, test } from "@playwright/test";

// A phone's menu, opened with a finger at the very end of a page, must be on the screen. A frame that lets the open menu grow
// past the header's own box can put it above the screen there, and a locator's tap hides that by scrolling first, so this taps
// the point itself. It asks nothing of what the page holds. Where the header does not follow the page, the menu is opened at the top.
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

test("the menu opened at the bottom of a page is on the screen", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "The menu button only exists at phone width.");
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  const button = page.locator("header button[aria-expanded]");
  const follows = await button.evaluate((el) => el.getBoundingClientRect().top >= 0);
  if (!follows) await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const box = await button.boundingBox();
  expect(box).not.toBeNull();
  await page.touchscreen.tap(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(button).toHaveAttribute("aria-expanded", "true");
  // Past the panel's opening: it grows for a moment, so wait until its height is above a single row and has stopped changing.
  await page.waitForFunction(() => {
    const menu = document.querySelector("#mobile-menu") as HTMLElement & { last?: number };
    const height = menu.getBoundingClientRect().height;
    const settled = height > 100 && height === menu.last;
    menu.last = height;
    return settled;
  }, undefined, { polling: 250 });
  await expect(button).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#mobile-menu a").first()).toBeInViewport({ ratio: 1 });
});
