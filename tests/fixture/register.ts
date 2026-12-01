import{test as base} from "@playwright/test";
import{RegisterPage} from "../pages/registerpage"

type fixture  = {
    regiser:RegisterPage
}

export const regiserTest = base.extend<fixture>({
    regiser:async({page} ,use)=>{
        const regiser = new RegisterPage(page)
        await use(regiser)
    }
})

export const expect = regiserTest.expect