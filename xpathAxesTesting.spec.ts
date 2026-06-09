import {test, expect, Locator} from  "@playwright/test";

test("verify data using xpath axes", async ({page})=>{

    // Navigate to the W3Schools HTML Table page
    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    // 1. Self Axis
    // Select the <td> element containing "Germany" and verify its text
    const GermanText: Locator=page.locator("//td[text()='Germany']/self::td");
    console.log(await GermanText.textContent());
    await expect(GermanText).toHaveText("Germany") //here we can use toBeVisible also
    await expect(GermanText).toBeVisible();

    // 2. Parent Axis
    // Get the parent <tr> of the "Germany" cell and verify row data
    const parentofTD: Locator= page.locator("//td[text()='Germany']/parent::tr") // tr is a target node, and parent of germany
    console.log(await parentofTD.allTextContents());
    await expect(parentofTD).toContainText("Maria Anders");

    // 3. Child Axis
    // Get all child <td> elements from the second table row
    const child_Record: Locator=page.locator("//table[@id='customers']//tr[2]/child::td"); // td-- allvalue 
    //const child_Record: Locator=page.locator("//table[@id='customers']//tr[2]/child::td[1]"); // td[1]-- based on index value should be print
    console.log(await child_Record.allTextContents()); // here printing  all vlaue 
    await expect(child_Record).toHaveCount(3); //  for counting we are using "toHaveCount" method

    // 4. Ancestor Axis
    // Get the ancestor <table> element of the "Germany" cell
    const GrantparentTag: Locator=page.locator("//td[text()='Germany']/ancestor::table");
    await expect(GrantparentTag). toHaveAttribute('id', 'customers'); // toHaveAttribute -- we can check attributes also here

    // 5. Descendant Axis
    // Select descendant <td> elements from the table
    //const allTds: Locator=page.locator("//table[@id='customers']/descendant::td"); // expected count is 18
    const allTds: Locator=page.locator("//table[@id='customers']/descendant::td[2]");
    console.log(await allTds.textContent());
    await expect(allTds).toHaveCount(1); // toHaveCount(18) for first line number 30

    // 6. Following Axis
    // Get the second <td> element that appears after "Alfreds Futterkiste"
    const followingCell: Locator=page.locator("//td[text()='Alfreds Futterkiste']/following::td[2]"); // expected Value is Germany
    console.log(await followingCell.textContent());
    await expect(followingCell).toHaveText("Germany");


    // 7. Following-Sibling Axis
    // Get all sibling <td> elements that appear after "Alfreds Futterkiste"
    const following_siblings:Locator=page.locator("//td[text()='Alfreds Futterkiste']/following-sibling::td"); // its will return only sibling value only not child sliblings value
    // instead of td we can use ::* also it will return all Siblings
    console.log(await following_siblings.allTextContents());
    await expect(following_siblings).toHaveCount(2);

    // 8. Preceding Axis
    // Get all <tr> elements that appear before the "Germany" cell
    const precedingCell: Locator=page.locator("//td[text()='Germany']/preceding::tr"); // it will before germany tr value
    console.log(await precedingCell.textContent()); // expected value is company, contact, Country
    await expect(precedingCell).toContainText("Company");

    // 9. Preceding-Sibling Axis
    // Get all sibling <td> elements that appear before the "Germany" cell
    const preceding_siblingValue: Locator = page.locator("//td[text()='Germany']/preceding-sibling:: td");  
    console.log(await preceding_siblingValue.allTextContents()); // Exepected Value is Alfreds Futterkiste, Maria Anders.
    await expect(preceding_siblingValue).toHaveCount(2);

    })