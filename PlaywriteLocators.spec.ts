import {test, expect, Locator} from "@playwright/test";

test("verify Playwrite Locators", async ({page})=>{

await page.goto("file:///C:/Users/hp/OneDrive/Desktop/SAMPLE.html");
let Pagetitle:string=await page.title();
console.log(Pagetitle); // Its returning Web page title

//Locators --- 
// 1. getByText
const Text:Locator=page.getByText(/Locator/i) // regex pattern
await expect(Text).toBeVisible();

// 2. getByRole
await page.getByRole('button', {name: "Open Text Page"}).click();
await page.getByRole('button', {name: "Back To Home"}).click();
})