import { Page, expect, Locator } from "@playwright/test";

export class tabsPage {
  readonly page: Page;
  readonly tabs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.tabs = page.locator("//a[normalize-space()='Click Here']");

  }

  async openTabsPage() {
    const [Tabs] = await Promise.all([
      this.page.waitForEvent("popup"),
      await this.tabs.click(),
    ]);
    Tabs.waitForLoadState();

    const pages = this.page.context().pages();
    const Tab1 = pages[0];
    const Tab2 = pages[pages.length - 1];
    await expect(Tab1.locator("//h3[normalize-space()='Opening a new window']")).toHaveText("Opening a new window");
    await expect(Tab2.locator('//h3[normalize-space()="New Window"]')).toHaveText("New Window");
  }

    async assertURL() {
    const pages = this.page.context().pages();
    const Tab1 = pages[0];
    const Tab2 = pages[pages.length - 1];
    await expect(Tab1).toHaveURL("https://the-internet.herokuapp.com/windows");
    await expect(Tab2).toHaveURL("https://the-internet.herokuapp.com/windows/new");
  }

  
}
