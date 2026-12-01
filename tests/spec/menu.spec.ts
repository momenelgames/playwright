import { test, expect } from "@playwright/test";

test("menu", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/jqueryui/menu#");
  await page.locator("//a[text()='Enabled']").hover();
  await page.locator("//a[text()='Downloads']").hover();

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator('//li[@id="ui-id-5"]').click(),
  ]);

  const path = await download.path();
  const fileName = download.suggestedFilename();
  await download.saveAs(fileName);
  console.log(`path :${path} , 
    fileName:${fileName}`);

  await page.locator("//a[normalize-space()='JQuery UI Menus']").click();
  await Promise.all([await page.waitForURL("https://api.jqueryui.com/menu/")]);

  await expect(page).toHaveURL("https://api.jqueryui.com/menu/");

  await page.locator("//a[text()='Download']").click();
  await expect(page.locator('//strong[text()="Quick downloads:"]')).toHaveText(
    "Quick downloads:",
  );
});

test("response" , async({request})=>{

})