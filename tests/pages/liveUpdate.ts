import { Locator, Page, expect } from "@playwright/test";

export class Live {
  readonly page: Page;
  readonly LiveUpadate: Locator;
  readonly button: Locator;
  readonly update: Locator;
  constructor(page: Page) {
    this.page = page;
    this.LiveUpadate = page.getByRole("status");
    this.button = page.getByRole("button", { name: "Start updates" });
    this.update = page.locator("#updates li");
  }

  async assertLive() {
    await this.button.click();
    await expect(this.LiveUpadate).toHaveText("Connected, waiting for updates");
    await expect(this.update).toHaveCount(5, { timeout: 10000 });
    await expect(this.LiveUpadate).toHaveText(
      "Done: the server sent all updates",
    );
  }
}
