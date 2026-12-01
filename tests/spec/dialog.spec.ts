import{test } from '../fixture/dialog'

test.beforeEach("Open start URL",async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
})
test('alert' , async({Alert})=>{
  await Alert.alert()
})

test("confirm" , async({Confirm})=>{
  await Confirm.confirmOk()
})

test("confirmCancel" , async({Confirm})=>{
  await Confirm.confirmCancel()
})

test("prompt" , async({Prompt})=>{
  await Prompt.promptOk()
})

test("promptCancel" , async({Prompt})=>{
  await Prompt.promptCancel()
})