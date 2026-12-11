import { expect, test } from "@playwright/test";

// The footer's Services pages sit behind a small toggle (Dylan, Dec 11, 2026): closed by default, keyboard and
// screen-reader correct, the links always in the HTML, and the list shown when JavaScript is off.
const servicePages = [
  "/services/residential-structural-design",
  "/services/low-rise-commercial-structural-design",
  "/services/glazing-and-mullion-engineering",
];

test("the footer's Services pages are closed by default and open with the toggle", async ({ page }) => {
  await page.goto("/about-us");
  const footer = page.getByRole("navigation", { name: "Footer" });
  const toggle = footer.getByRole("button", { name: "Services pages" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(footer.getByRole("link", { name: "Services", exact: true })).toBeVisible();
  for (const href of servicePages) await expect(footer.locator(`a[href="${href}"]`)).toBeHidden();

  // The button names the one list it opens.
  const controls = await toggle.getAttribute("aria-controls");
  await expect(page.locator(`[id="${controls}"]`)).toHaveCount(1);

  // Closed, Tab goes from the button straight past the hidden links to About.
  await toggle.focus();
  await page.keyboard.press("Tab");
  await expect(footer.getByRole("link", { name: "About", exact: true })).toBeFocused();

  const box = await toggle.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);

  // Opening the list changes nothing above the footer.
  const footerTop = await page.locator("footer").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  for (const href of servicePages) await expect(footer.locator(`a[href="${href}"]`)).toBeVisible();
  expect(await page.locator("footer").evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(footerTop);

  // Open, Tab goes from the button into the three links in order.
  for (const href of servicePages) {
    await page.keyboard.press("Tab");
    await expect(footer.locator(`a[href="${href}"]`)).toBeFocused();
  }

  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  for (const href of servicePages) await expect(footer.locator(`a[href="${href}"]`)).toBeHidden();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the footer shows the Services pages and no toggle", async ({ page }) => {
    await page.goto("/about-us");
    const footer = page.getByRole("navigation", { name: "Footer" });
    for (const href of servicePages) await expect(footer.locator(`a[href="${href}"]`)).toBeVisible();
    await expect(footer.getByRole("button", { name: "Services pages" })).toBeHidden();
  });
});
