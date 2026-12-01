import { test, expect } from "@playwright/test";

test("autoComplete", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/autocomplete");
  await page.locator('[id="autocomplete"]').pressSequentially("ki");
  await page.getByText("Kiwi", { exact: true }).click();
  await expect(page.locator("//p[@id='selected']")).toHaveText(
    "You selected: Kiwi",
  );
});
