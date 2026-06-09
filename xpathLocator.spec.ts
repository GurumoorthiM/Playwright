import {test, expect,Locator} from "@playwright/test";

test("Verify xpath Locator", async({page})=>{

await page.goto("https://demowebshop.tricentis.com");

// 1. absolute xpath
const absoultstring: Locator=page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[3]/form[1]/input[2]");
const countofLocator= await absoultstring.count();
console.log('count of string is - xpathLocator.spec.ts:10', countofLocator);
await expect(absoultstring).toBeVisible();

//2. relative Xpath -

// we can use xpath with operator
const RelativeString:Locator=page.locator("//input[@value='Search ' or @type='submit']");
const countofstring1= await RelativeString.count();
console.log('count of string is - xpathLocator.spec.ts:18', countofstring1);
await expect(RelativeString).toBeVisible();

/* in xpath having more functions
1. Contains() --//Parent tag[contains(@attributes, 'value')];
2. start-with()
3. 

*/

//1. Contains

const Product: Locator= page.locator("//h2/a[contains(@href, \'computer\')]");
const countOfProduct = await Product.count();
console.log(countOfProduct); //expected count is 4
//expect(countOfProduct).toBeGreaterThan(0); // no need for await statement here, becuase toBeGreaterthan function doing comparision thay why
//expect(countOfProduct).toBeLessThan(5);
expect(countOfProduct).toBeGreaterThanOrEqual(4);

// if you want to check first, last, nth value this product you can you "textcontent" keyword for single varible.

//TextContent()
console.log(await Product.first().textContent()); // Brings the first element's text

console.log(await Product.last().textContent()); // Brings the last element's text

console.log(await Product.nth(2).textContent()); // Brings the text of the 4th element (index starts from 0)

//allTextContents
console.log (await Product.allTextContents()); // allTestContents -- printing all value in array format

// while you loop value before you need to store value in array variable then only you can loop the value

const listOfItem:String[]= await Product.allTextContents(); 

for(const pt of listOfItem){
console.log(pt); // of -- means element text should bring 
}

for(const Indexofpt in listOfItem){
console.log(Indexofpt); //  in means index of element
}

// 2. start-with() // we can find starting element

const FindingStartwithtext: Locator=page.locator("//h2//a[starts-with(@href, '/build')]");
const CountNumber:number= await FindingStartwithtext.count();
console.log(CountNumber); //Expected Value is 3
await expect (CountNumber).toBeGreaterThan(0);


//3. text()
const reglink: Locator=page.locator("//a[text()='Register']");
await expect(reglink).toBeVisible();

//4. xpath with Last() Function
const LastElementValue:  Locator= page.locator("//div[@class='column my-account']//li[last()]"); // it will bring last element text value.
console.log(await LastElementValue.textContent());
await expect(LastElementValue).toBeVisible();

//5. posistion
const positionElementValue:  Locator= page.locator("//div[@class='column my-account']//li[position()=2]"); // it will bring last element text value.
console.log(await positionElementValue.textContent());
await expect(positionElementValue).toBeVisible();


})

