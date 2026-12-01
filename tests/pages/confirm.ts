import{Page , expect , Locator} from "@playwright/test"

export class confirm {
    readonly page: Page;
    readonly button:Locator;
    readonly text:string
    readonly result:Locator

    constructor(page:Page){
        this.page = page;
        this.button = page.locator("//button[normalize-space()='Click for JS Confirm']")
        this.text= "I am a JS Confirm";
        this.result = page.locator("//p[@id='result']")
    }

    async confirmOk(){
        this.page.on('dialog' , async(confirm)=>{
            const message = confirm.message();
            expect(message).toBe(this.text)
            await confirm.accept()
            expect(this.result).toHaveText("You clicked: Ok")
        })

        await this.button.click()
    }

    async confirmCancel(){
        this.page.on('dialog', async(confirm)=>{
            const message = confirm.message();
            expect(message).toBe(this.text)
            await confirm.dismiss()
            expect(this.result).toHaveText("You clicked: Cancel")
        })
        await this.button.click()
    }
}