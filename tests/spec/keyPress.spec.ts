import { test, expect } from "@playwright/test";

test("keypress", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/key_presses");
  await page.locator("//input[@id='target']").press("Tab");
  await expect(page.locator("//p[@id='result']")).toHaveText(
    "You entered: TAB",
  );
});
