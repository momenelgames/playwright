import { test, expect } from "@playwright/test";

test("upload", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/upload");
  const upload = await Promise.all([
    page.waitForEvent("filechooser"),
    page.locator("//input[@id='file-upload']").click(),
  ]);

  await upload[0].setFiles("F:/playwright/Images.txt");
  await page.locator("//input[@id='file-submit']").click();

  await page.waitForTimeout(2000);

  await page.close();
});
