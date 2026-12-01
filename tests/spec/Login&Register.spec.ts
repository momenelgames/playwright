import { test } from "../fixture/login";
import { regiserTest } from "../fixture/register";
import validjson from "../data/valid.json";
import invalidjson from "../data/invalid.json";

test.describe("Register test case", async () => {
  regiserTest("Successful Registration", async ({ regiser }) => {
    await regiser.open();
    await regiser.register(
      validjson.username,
      validjson.password,
      validjson.confirmPassword,
    );
    await regiser.assertRegistrationSuccess();
  });

  regiserTest("invalid Registration", async ({ regiser }) => {
    await regiser.open();
    await regiser.register(
      invalidjson.username,
      invalidjson.password,
      invalidjson.confirmPassword,
    );
    await regiser.assertRegistrationFailure();
  });
  regiserTest("already exists Registration", async ({ regiser }) => {
    await regiser.open();
    await regiser.register(
      validjson.username,
      validjson.password,
      validjson.confirmPassword,
    );
    await regiser.registerAlreadyExists();
  });
});

test.describe("Login test case", async () => {
  test("Successful Login", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(validjson.username, validjson.password)
    await loginPage.ClickLoginButton();
    await loginPage.assertLoginSuccess();
    await loginPage.clickLogout();
    await loginPage.assertLogoutSuccess();
  });

  test("invalid username", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(invalidjson.username, invalidjson.password);
    await loginPage.ClickLoginButton();
    await loginPage.assertLoginFailure();
  });

  test("invalid password", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(validjson.username, invalidjson.password);
    await loginPage.ClickLoginButton();
    await loginPage.assertLoginFailure();
  });
});
