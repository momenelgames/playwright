import { test, expect } from "@playwright/test";

test("windows", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Windows.html");
  await page
    .locator("//a[normalize-space()='Open New Seperate Windows']")
    .click();

  const [newWindow] = await Promise.all([
    page.context().waitForEvent("page"),
    page.locator('[onclick="newwindow()"]').click(),
  ]);
  await newWindow.waitForLoadState();

  await newWindow.locator('[href="/documentation"]').click();

  await expect(
    newWindow.locator(
      "//h1[normalize-space()='The Selenium Browser Automation Project']",
    ),
  ).toHaveText("The Selenium Browser Automation Project");
});
