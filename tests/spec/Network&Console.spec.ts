import { test, expect } from "@playwright/test";

// response status 200
test("ResOk", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/network_console");

  const [responsePromise] = await Promise.all([
    page.waitForResponse(
      (response) =>
        response.status() === 200 &&
        response.request().method() === "GET" &&
        response.url().includes("/network_console/data"),
    ),
    page.locator('//button[@id="fetch-json"]').click(),
  ]);

  const response = await responsePromise;
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const data = await response.json();
  expect(data).toEqual({ fruit: "apple", count: 3 });
});

// response status 500
test("request", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/network_console");

  const [responsePromise] = await Promise.all([
    page.waitForResponse(
      (response) =>
        response.status() === 500 &&
        response.request().method() === "GET" &&
        response.url().includes("/status_codes/500"),
    ),
    page.locator("#fetch-error").click(),
  ]);

  const response = await responsePromise;
  expect(response.status()).toBe(500);
  expect(response.ok()).toBeFalsy();
});

// message in console
test("console", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/network_console");

  const [msg] = await Promise.all([
    page.waitForEvent("console", (consolemessage) =>
      consolemessage.text().includes("the-internet: an error message"),
    ),
    page.locator("//button[@id='log-console']").click(),
  ]);

  expect(msg.text()).toContain("the-internet: an error message");
  expect(msg.type()).toBe("error");
});

// page error
test("pageError", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/network_console");
  const error = page.waitForEvent("pageerror");
  await page.locator("//button[@id='throw-error']").click();
  const err = await error;
  expect(err.message).toContain("the-internet: thrown on purpose");
});

// CSP Violation security policy
test("CSP Violation", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/network_console");
  const [msg] = await Promise.all([
    page.waitForEvent("console", (CSP) =>
      CSP.text().includes(
        `Loading the image 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' violates the following Content Security Policy directive: "img-src 'self'". The policy is report-only, so the violation has been logged but no further action has been taken.`,
      ),
    ),
    page.locator("//button[@id='csp-violation']").click(),
  ]);

  expect(msg.text()).toContain(
    `Loading the image 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' violates the following Content Security Policy directive: "img-src 'self'". The policy is report-only, so the violation has been logged but no further action has been taken.`,
  );
});

// response status 301 Moved Permanently

test("response301", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/status_codes");

  const [responsePromise] = await Promise.all([
    page.waitForResponse(
      (response) =>
        response.status() === 301 &&
        response.request().method() === "GET" &&
        response.url().includes("/status_codes/301"),
    ),
    page.locator('//a[@href="status_codes/301"]').click(),
  ]);

  const response = await responsePromise;

  expect(response.status()).toBe(301);
  expect(response.ok()).toBeFalsy();
});

// response status 404 Not Found

test("response404", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/status_codes");

  const [responsePromise] = await Promise.all([
    page.waitForResponse(
      (response) =>
        response.status() === 404 &&
        response.request().method() === "GET" &&
        response.url().includes("/status_codes/404"),
    ),
    page.locator('//a[@href="status_codes/404"]').click()
  ]);

  const response = await responsePromise

  expect(response.status()).toBe(404)
  expect(response.ok()).toBeFalsy()
});
