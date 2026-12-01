import { expect, Locator, Page } from "@playwright/test";

export class RegisterPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly button: Locator;

  readonly URL: string = "https://practice.expandtesting.com/login";
  constructor(page: Page) {
    this.page = page;
    this.username = page.locator("//input[@id='username']");
    this.password = page.locator("//input[@id='password']");
    this.confirmPassword = page.locator("//input[@id='confirmPassword']");
    this.button = page.locator("//button[normalize-space()='Register']");
  }

  async register(username: string, password: string, confirmpassword: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmpassword);
    await this.button.click();
  }

  async open() {
    await this.page.goto("https://practice.expandtesting.com/register");
  }
  async assertRegistrationSuccess() {
    await expect(this.page).toHaveURL(this.URL);
  }

  async assertRegistrationFailure() {
    await expect(this.page.locator("div[id='flash'] b")).toHaveText(
      "Passwords do not match.",
    );
  }

  async registerAlreadyExists() {
    await expect(this.page.locator("div[id='flash'] b")).toHaveText(
      "An error occurred during registration. Please try again.",
    );
  }
}
