import { Page , Locator, expect  } from "@playwright/test";

export class alert{
    readonly page: Page;
    readonly button:Locator;
    readonly text:string
    readonly result:Locator; 
    constructor(page:Page){
        this.page = page;
        this.button = page.locator("//button[normalize-space()='Click for JS Alert']")
        this.text= "I am a JS Alert";
        this.result = page.locator("//p[@id='result']")
    }

    async alert(){
         this.page.on('dialog' , async (alert)=>{
            const message = alert.message();
            expect(message).toBe(this.text)
            await alert.accept()
            await expect(this.result).toHaveText("You successfully clicked an alert")
        })
        await this.button.click()
    }

}