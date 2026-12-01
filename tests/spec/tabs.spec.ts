import { test, expect } from "@playwright/test";
import { tabsPage } from "../pages/tabs";
test("tabs", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/windows");
  const tabs = new tabsPage(page);
  await tabs.openTabsPage();
  await tabs.assertURL();
});


