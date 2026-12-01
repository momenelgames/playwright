import {Page , expect , Locator} from "@playwright/test"

export class prompt {
    readonly page:Page ;
    readonly button:Locator;
    readonly text:string
    readonly result:Locator;

    constructor(page:Page){
        this.page = page;
        this.button = page.locator("//button[normalize-space()='Click for JS Prompt']")
        this.text = "I am a JS prompt";
        this.result = page.locator("//p[@id='result']")
    }

    async promptOk(){
        this.page.on('dialog', async(prompt)=>{
            const message = prompt.message();
            expect(message).toBe(this.text);
            await prompt.accept("hello")
            expect(this.result).toHaveText("You entered: hello")
        })
        await this.button.click()
    }

    async promptCancel(){
       this.page.on('dialog', async(prompt)=>{
            const message = prompt.message();
            expect(message).toBe(this.text);
            await prompt.dismiss()
            expect(this.result).toHaveText("You entered: null")
        })
        await this.button.click()
    }

    async promptSign(){
        this.page.on('dialog', async(prompt)=>{
            expect(this.page.locator("//body")).toHaveText("Not authorized")
            await prompt.dismiss()
        })
        
    }
}
