import {test, expect, Locator} from "@playwright/test";

/*
We have four combination of css locator
1. tag with id value : Tag#idvalue --> here # is identification of id 
2. tag with Classs   : Tag.Class --> here . is identification of class attributes
3. tag with any other attributes : Tag[attributename=Value]
4. tag with class and anyother attributes : Tag.Class[attributename=value]

For above mentioned combination we can use with tag and without tag also. tag is optional

*/

test("Verify Css Locator in playwright", async ({page})=>{

    // Navigate the web page 
    await page.goto("https://demowebshop.tricentis.com");

    //tag#id
    const SearchBox: Locator = page.locator("input#small-searchterms"); // we can remove input  tag also this is optional
    await expect(SearchBox). toBeVisible(); // we are checking search box is visible or not 
    await SearchBox.fill("Laptop"); // filling the value into search box

    await page.waitForTimeout(5000); //pause the page for 5 second we can see the input value

    //2.  tag.class -- 

    const SearchButton: Locator= page.locator("input.button-1.search-box-button"); // if you class value contains with space we should use another . notation
    await SearchButton.click(); // Click () works for click the button
    await page.waitForTimeout(5000);//pause the page for 5 second we can see the input value

    //3. tag[attribute="attribute value"]  

    const addToCartButton: Locator = page.locator("input[value='Add to cart']");
    await addToCartButton.click();
    await page.waitForTimeout(5000);

    //tag is optional
    const shoppingcardLink: Locator= page.locator("[id='topcartlink']");
    await shoppingcardLink.hover();
    await page.waitForTimeout(5000);    

    //4. tag.class[attribute="attributeValue"]




})
