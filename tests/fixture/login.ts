import {test as base} from "@playwright/test";
import {LoginPage} from "../pages/login"
type fixture = {
    loginPage: LoginPage
}

export const test  = base.extend<fixture>({
    loginPage:async({page} , use)=>{
        const loginPage = new LoginPage(page)
        await use(loginPage)
    }
})

export const expect = test.expect