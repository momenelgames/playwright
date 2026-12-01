import { test, expect } from "@playwright/test";

test("download", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/download");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("//a[normalize-space()='Images.txt']").click(),
  ]);

  const path = await download.path();
  const fileName = download.suggestedFilename();
  await download.saveAs(fileName)
  console.log(`path :${path} , 
    fileName:${fileName}`);
});


