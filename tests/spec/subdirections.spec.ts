import {test , expect} from"@playwright/test";

test("subdirections" , async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/subdirectories");

    const path = [
        {url:"/subdirectories/one" , text:"Subdirectory One"},
        {url:"/subdirectories/two" , text:"Subdirectory Two"},
        {url:"/subdirectories" , text:"Subdirectories"}
    ]

    for(const paths of path){
        if(paths.url==="/subdirectories"){
            await page.locator("//pre[normalize-space()='/subdirectories']").click()
        }else{
            await page.locator(`//pre[normalize-space()='${paths.url}']`).click()
        }
        await expect(page).toHaveURL(`https://the-internet.herokuapp.com${paths.url}`);
        await expect(page.locator(`//h1[normalize-space()='${paths.text}']`)).toHaveText(paths.text);
    }
})