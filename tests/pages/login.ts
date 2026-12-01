import {Page , Locator , expect} from "@playwright/test"
export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly button: Locator;

   constructor(page:Page){
    this.page = page;
    this.username = page.locator("//input[@id='username']");
    this.password = page.locator("//input[@id='password']")
    this.button = page.locator("//button[@id='submit-login']")
   } 

   async open(){
    await this.page.goto("https://practice.expandtesting.com/login")
   }

   async login(username: string, password: string){
    await this.username.pressSequentially(username , {delay:200})
    await this.password.pressSequentially(password , {delay:200})
   }
   async ClickLoginButton(){
    await this.button.click()
   }
   async assertLoginSuccess(){
    await expect(this.page.locator("div[id='flash'] b")).toHaveText("You logged into a secure area!")
   }
   async clickLogout(){
    await this.page.locator("//a[@class='button secondary radius btn btn-danger']").click()
   }
    async assertLogoutSuccess(){
        await expect(this.page.locator("div[id='flash'] b")).toHaveText("You logged out of the secure area!")
    }

    async assertLoginFailure(){
        await expect(this.page.locator("div[id='flash'] b")).toHaveText("Your password is invalid!")
    }
}