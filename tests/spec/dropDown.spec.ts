import { test, expect } from "@playwright/test";

test("dropdown", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");
  await page.selectOption('[id="dropdown"]', {
    value: "1",
  });
  await expect(page.locator('[id="dropdown"]')).toHaveValue("1");
});

test("multi select dropdown", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/multiple_dropdown");
  await page.selectOption('[id="multiple-dropdown"]', [
    { value: "1" },
    { value: "2" },
    { value: "3" },
  ]);
});

test('dynamic dropDown', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/custom_dropdown")
    await page.locator('[id="fruit-combo"]').click()
    await page.locator("//div[@id='fruit-banana']").click()
    await expect(page.locator('[id="fruit-combo"]')).toHaveText("Banana")
    await expect(page.locator("//p[@id='result']")).toHaveText("Selected: banana")
})