import { test, expect } from "@playwright/test";

// test("review", async ({ page }) => {
//   await page.goto("https://the-internet.herokuapp.com/windows");

//   const [tabs] = await Promise.all([
//     page.context().waitForEvent("page"),
//     page.locator("//a[normalize-space()='Click Here']").click(),
//   ]);

//   tabs.waitForLoadState();

//   const tab = page.context().pages();

//   const tab1 = tab[0];
//   const tab2 = tab[tab.length - 1];

//   await expect(
//     tab1.locator("//h3[normalize-space()='Opening a new window']"),
//   ).toHaveText("Opening a new window");
//   await expect(tab2.locator("//h3[normalize-space()='New Window']")).toHaveText(
//     "New Window",
//   );

//   await expect(tab2).toHaveURL(
//     "https://the-internet.herokuapp.com/windows/new",
//   );
// });

// test("review", async ({ page }) => {
//   await page.goto("https://demo.automationtesting.in/Windows.html");
//   await page
//     .locator("//a[normalize-space()='Open New Seperate Windows']")
//     .click();
//   const [window] = await Promise.all([
//     page.context().waitForEvent("page"),
//     page.locator("//button[@class='btn btn-primary']").click(),
//   ]);

//   window.waitForLoadState();

//   await expect(window).toHaveURL("https://www.selenium.dev/");

//   await window.locator("//span[normalize-space()='Downloads']").click();

//   await expect(window.locator("//div[@class='col']//div[@class='row']"))
//     .toHaveText(`DownloadsBelow is where you can find the latest releases of all the Selenium components.You can also find a list of previous releases, source code, and additional information for Maven users.`);
// });

// test("review", async ({ page }) => {
//   const path = [
//     {
//       path: "/subdirectories/one",
//       text:"Subdirectory One"
//     },
//     {
//       path: "/subdirectories/two",
//       text:"Subdirectory Two"
//     },
//     {
//       path: "/subdirectories",
//       text:"Subdirectories"
//     }
//   ]

//   await page.goto("https://the-internet.herokuapp.com/subdirectories");

//   for (const paths of path){
//     if (paths.path === "https://the-internet.herokuapp.com/subdirectories") {
//       await page.locator(`//pre[normalize-space()='/subdirectories']`).click();
//     }else{
//       await page.locator(`//pre[normalize-space()='${paths.path}']`).click();
//     }
//     await expect(page).toHaveURL(`https://the-internet.herokuapp.com${paths.path}`);
//     await expect(page.locator(`//h1[normalize-space()='${paths.text}']`)).toHaveText(paths.text);
//   }
// });

// test("review", async ({ page }) => {
//   await page.goto("https://the-internet.herokuapp.com/autocomplete");

//   await page
//     .locator("//input[@id='autocomplete']")
//     .pressSequentially("ap", { delay: 500 });
//   await page.getByText("Apple", { exact: true }).click();
//   await expect(page.locator("//p[@id='selected']")).toHaveText(
//     "You selected: Apple",
//   );
// });

// test("liveUpdate", async ({ page }) => {
//   await page.goto(
//     "https://the-internet.herokuapp.com/live_updates?count=10&interval=300",
//   );
//   await page.locator('[id="start"]').click();
//   await expect(page.locator('[id="connection"]')).toHaveText(
//     "Connected, waiting for updates",
//   );
//   await expect(page.locator("#updates li")).toHaveCount(10, {
//     timeout: 10000,
//   });
//   await expect(page.locator('[id="connection"]')).toHaveText(
//     "Done: the server sent all updates",
//     { timeout: 10000 },
//   );
// });

// test("key_presses", async ({ page }) => {
//   await page.goto("https://the-internet.herokuapp.com/key_presses");
//   await page.locator("//input[@id='target']").press('Tab');
//   await expect(page.locator("//p[@id='result']")).toHaveText(
//     "You entered: TAB",
//   );
//   await page.close()
// });

// test("forget password", async ({ page }) => {
//   await page.goto("https://the-internet.herokuapp.com/forgot_password");
//   await page.locator("//input[@id='email']").fill("momen@gmail.com");
//   await page.getByRole("button", { name: "Retrieve password" }).click();
//   await page.waitForLoadState();
//   await expect(page).toHaveURL(
//     "https://the-internet.herokuapp.com/email_sento",
//   );
//   await expect(page.locator("#content")).toHaveText("Your e-mail's been sent!");
// });

// test("Accessibility Issues", async ({ page }) => {
//   await page.goto("https://the-internet.herokuapp.com/accessibility_issues");
//   const issuseLocator = page.locator("#content");
//   const issuse = issuseLocator.allTextContents();
//   await page.locator("//a[text()='Show the fixed page']").click();
//   expect
//     .poll(async () => {
//       return await issuseLocator.allTextContents();
//     })
//     .not.toEqual(issuse);
// });

test("review", async ({ request }) => {
  const res = await request.get(
    "https://practice.expandtesting.com/notes/api/health-check",
  );
  const startTime = Date.now();
  const body = await res.json();
  console.log(body);

  const headers = res.headers();
  console.log(headers);

  expect(res.status()).toBe(200);
  expect(body.message).toEqual("Notes API is Running");
  const endTime = Date.now();
  console.log(`Response time: ${endTime - startTime} ms`);

  const responseTime = endTime - startTime;
  expect(responseTime).toBeLessThanOrEqual(500);
});

test("OTP", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/otp-login");

  await page.locator("#email").fill("practice@expandtesting.com");
  await page.locator("#btn-send-otp").click();
  await expect(page.locator("#otp-message")).toHaveText(
    "We've sent an OTP code to your email: practice@expandtesting.com",
  );
  await page.locator("#otp").fill("214365");
  await page.locator("#btn-send-verify").click();
  await expect(page.locator("//h3[@id='username']")).toHaveText("Hi, Guest!");
  await page.locator("//i[contains(text(),' Logout')]").click();
  await expect(page).toHaveURL("https://practice.expandtesting.com/login");
});

test("radio", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/radio-buttons");
  await page.getByLabel("Red").check();
  await expect(page.getByLabel("Red")).toBeChecked();
  await page.getByLabel("Football").check();
  await expect(page.getByLabel("Football")).toBeChecked();
});

test("prompt", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/js-dialogs");
  page.on("dialog", async (prompt) => {
    const message = prompt.message();
    expect(message).toBe("I am a Js prompt");
    await prompt.accept("momen");
    expect(page.locator("#dialog-response")).toHaveText("momen");
  });
  await page.locator("#js-prompt").click();
});

test("confirm", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/js-dialogs");
  page.on("dialog", async (confirm) => {
    const message = confirm.message();
    expect(message).toBe("I am a Js Confirm");
    await confirm.accept();
    expect(page.locator("#dialog-response")).toHaveText("Ok");
  });
  await page.locator("#js-confirm").click();
});

test("Dynamic Table page", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/dynamic-table");

  const headers = await page
    .getByRole("row")
    .first()
    .getByRole("columnheader")
    .allInnerTexts();

  const cpuIndex = headers.indexOf("CPU");

  const chromeRow = page.getByRole("row").filter({
    has: page.getByRole("cell", {
      name: "Chrome",
      exact: true,
    }),
  });

  const tableCPU = await chromeRow.getByRole("cell").nth(cpuIndex).innerText();

  const yellowText = await page.locator("#chrome-cpu").innerText();

  const yellowCPU = yellowText.match(/\d+(?:\.\d+)?%/)?.[0];

  expect(yellowCPU).toBeDefined();
  expect(tableCPU).toBe(yellowCPU);
});
