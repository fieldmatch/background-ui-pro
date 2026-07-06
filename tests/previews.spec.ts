import { expect, test } from "@playwright/test";

test("ready previews render without console errors", async ({ page }) => {
  test.setTimeout(420_000);
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Background UI Pro" })).toBeVisible();

  const readyRows = page.locator(".item-row", { hasText: "Ready" });
  const count = await readyRows.count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index += 1) {
    const row = readyRows.nth(index);
    const itemName = ((await row.locator("strong").first().innerText()).trim()) || `ready item ${index}`;
    await test.step(`preview ${itemName}`, async () => {
      await row.scrollIntoViewIfNeeded();
      await row.click();
      const preview = page.locator("[data-preview-container='true']");
      await expect(preview).toBeVisible();
      await expect(page.locator("[data-preview-error='true']")).toHaveCount(0);
      await expect(page.locator(".control-grid")).toBeVisible();

      const box = await preview.boundingBox();
      expect(box?.width ?? 0).toBeGreaterThan(100);
      expect(box?.height ?? 0).toBeGreaterThan(100);

      if (box) {
        await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
        await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.5);
        await page.mouse.wheel(0, 420);
        await page.waitForTimeout(250);
      }

      await expect(page.locator("[data-preview-error='true']")).toHaveCount(0);
      const visibleText = (await preview.innerText()).trim();
      const canvasCount = await preview.locator("canvas").count();
      const svgCount = await preview.locator("svg").count();
      const childCount = await preview.locator("*").count();
      expect(
        visibleText.length + canvasCount + svgCount + childCount,
        `${itemName} rendered no detectable preview content`,
      ).toBeGreaterThan(0);
    });
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
