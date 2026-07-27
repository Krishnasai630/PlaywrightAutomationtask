import { test, expect } from '@playwright/test';

test('pagination WebTable', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

   const title = await page.title();

   console.log(title);

   const paginationCount=await page.locator("//ul[@id='pagination']//a").count();

   const pageLocator=page.locator("//ul[@id='pagination']//a");

   const rowcount=await page.locator("//table[@id='productTable']//tr").count();

   const colCount=await page.locator("//table[@id='productTable']//tr[1]//th").count();

   let sumPrice=0;

   for(let i=0;i<paginationCount;i++)
   {
    for(let j=1;j<rowcount;j++)
     {
        for(let k=1;k<=colCount;k++)
        {
            const header=await page.locator(`//table[@id='productTable']//tr[1]//th[3]`).textContent();

            const name=await page.locator(`//table[@id='productTable']//tr[${j}]//td[2]`).textContent();

            const price=await page.locator(`//table[@id='productTable']//tr[${j}]//td[3]`).textContent();

            const priceText= price.replace("$","").trim();

            console.log(`Product: ${name}, Price: ${priceText}`);

            if(header.includes("Price") && priceText!=="")
            {
                sumPrice+=parseInt(priceText);
            }
        }
     }
        await pageLocator.nth(i).click();

        console.log("sum of price in page "+i+" is: "+sumPrice);
   }

    console.log(`Total price is: ${sumPrice}`);

//     const paginationLinks = page.locator('#pagination a');

// for (let i = 0; i < await paginationLinks.count(); i++) {

//   await paginationLinks.nth(i).click();

//   const rows = page.locator('#productTable tbody tr');
//   let sumPrice = 0;

//   for (let j = 0; j < await rows.count(); j++) {

//     const name = await rows.nth(j).locator('td').nth(1).textContent();
//     const priceText = await rows.nth(j).locator('td').nth(2).textContent();

//     const price = parseFloat(priceText.replace('$', '').trim());

//     console.log(`Product: ${name}, Price: ${price}`);

//     sumPrice += price;
//   }

//   console.log(`Sum of price in page ${i + 1}: ${sumPrice}`);
// }
})
