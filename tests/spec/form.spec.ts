import { test, expect } from "@playwright/test";
test.beforeEach("this is rin before each test", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/large_form");
});
test.describe("form", () => {
  test("account", async ({ page }) => {
    await expect(
      page.locator("//legend[normalize-space()='Account']"),
    ).toHaveText("Account");
    await page
      .locator('[id="first-name"]')
      .pressSequentially("momen", { delay: 200 });
    await page
      .locator('[id="last-name"]')
      .pressSequentially("elgamasy", { delay: 200 });
    await page
      .locator("//input[@name='email']")
      .pressSequentially("momen@gmail.com");
    await page
      .locator("//input[@name='password']")
      .pressSequentially("12345678", { delay: 200 });
    await page
      .getByPlaceholder("Nickname (optional)")
      .pressSequentially("momen", { delay: 200 });
  });

  test("Details", async ({ page }) => {
    await expect(
      page.locator("//legend[normalize-space()='Details']"),
    ).toHaveText("Details");
    await page.locator("//input[@id='birthday']").fill("2006-12-23");
    await expect(page.locator("//input[@id='birthday']")).toHaveValue(
      "2006-12-23",
    );
    await page.waitForTimeout(2000);
    const age = page.locator("//input[@name='age']")
    
    await page.waitForTimeout(2000);

    await page.selectOption('//select[@name="country"]', { value: "de" });

    await page.selectOption('//select[@name="languages[]"]', [
      { value: "English" },
      { value: "German" },
    ]);
    await page.waitForTimeout(2000);

    await page
      .locator('//textarea[@id="bio"]')
      .pressSequentially("i`m momen abdelkader elgamesy ");
  });

  test("Preferences", async ({ page }) => {
    await expect(
      page.locator("//legend[normalize-space()='Preferences']"),
    ).toHaveText("Preferences");
    await page.waitForTimeout(2000);
    await page.locator('//input[@value="phone"]').check();
    await page.locator('//input[@value="testing"]').check();
    await page.locator('//input[@value="automation"]').check();
    await page.waitForTimeout(2000);
    const arrow = page.locator('//input[@name="experience"]');
    for (let i = 0; i < 5; i++) {
        await arrow.press("ArrowRight");
    }
    await page.waitForTimeout(2000);
    await page.locator('//input[@name="color"]').fill("#000000");
  });

  test("submit" , async({page})=>{
    await page.locator('//input[@value="accepted"]').check();
    await page.locator('//button[@id="submit"]').click();
    // await expect(page.locator('//button[@type="reset"]')).toBeVisible()
  })
});
