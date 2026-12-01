import { test, expect } from "@playwright/test";
test("Dynamic Content", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_content");
  const content = page.locator("//div[@class='example']//div[@id='content']");
  const before = await content.allTextContents();
  await page.locator("//a[normalize-space()='click here']").click();
  await expect
    .poll(async () => {
      return await content.allTextContents();
    })
    .not.toEqual(before);
});
