import {test, expect} from "@playwright/test"

/* syntax of the test funtion

test("title", ()=>{

//steps
}) */

/* Most widly used comment
{
for UI -- npx playwright test -- ui
For Run all test -- npx playwright test (All Browser)
For Run html report -- npx playwright show-report
for particular test case -- npx playwright test MyfirsttestingProject 
for particular Browser -- npx playwright test --project=chromium
based on words we are run the test -- npx playwright test -g "verify"
play write run default headless mode.
if you we are headed mode -- npx playwright test --headed
For debug -- npx playwright test filename --debug

}*/


// Verify title
test("verify the title", async ({page})=>{

     await page.goto("https://login.salesforce.com/"); // which  website we need to navigate add that website link here

    let title: string= await page.title();
    console.log(title);
    await expect(page).toHaveTitle("Login | Salesforce"); // expeted Login | Salesforce


})

test ("verify the URL", async ({page})=>{

  await  page.goto("https://login.salesforce.com/") // goto--Navigate to this page 
    let URL:string = await page.url(); //page.url() --> fetch the URL
    console.log(URL); // Print the url
   await expect(page).toHaveURL(/login/); //expect  -- Validatation  --Check mantioned word ("Salesforce") avaliable in the URl. and here case sensitive also there.
   // toHaveURL -- we can pass full url or we can pass partial url like "/searchname/". 


})