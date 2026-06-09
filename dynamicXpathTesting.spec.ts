import {test, expect, Locator} from "@playwright/test";

test("Verify Dynamic  Button using xpath", async ({page})=>{

await page.goto("file:///C:/Users/hp/OneDrive/Desktop/some_test/Playwright/tests/Dynamic_xpath_tesing.html");

// using Xpath 
/*
for(let i=0; i<5; i++)
{
   const dynButton: Locator = page.locator("//button[text()='Start' or text()='Stop']");
   //const dynButton: Locator = page.locator("//button[@name='Start' or @name='Stop']");
   //const dynButton: Locator = page.locator("//button[contains(@name, 'st')]");
   //const dynButton: Locator = page.locator("//button[start-with(@name, 'st')]");

  await dynButton.click();

  await page.waitForTimeout(2000); // waitng for  2 seconds
}
  */

/*
// using Playwright default locator
for(let i=0; i<5; i++){
   const dynButton: Locator = page.getByRole('button', {name: /Start|Stop/}); // no need to use single or double quotation
    
  await dynButton.click();
  await page.waitForTimeout(2000); // waitng for  2 seconds
}
  */

// Css Locator: 
for(let i=0; i<5; i++){
   const dynButton: Locator = page.locator(".dynamic-btn"); // we can use directly attibute value here usign . notation
    
  await dynButton.click();
  await page.waitForTimeout(2000); // waitng for  2 seconds
}



})