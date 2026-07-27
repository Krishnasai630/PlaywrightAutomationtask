import { test, expect } from '@playwright/test';

test('static WebTable', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

   const title = await page.title();

   console.log(title);

  const colCount = await page.locator("//table[@name='BookTable']//tr[1]//th").count();
  const rowCount = await page.locator("//table[@name='BookTable']//tr").count();

  for (let i = 2; i <= rowCount; i++) {
    for (let j = 1; j <= colCount; j++) {

     
     
      const header = await page.locator(`//table[@name='BookTable']//tr[1]//th[${j}]`).textContent();
      const cell = await page.locator(`//table[@name='BookTable']//tr[${i}]//td[${j}]`).textContent();

      console.log(`${header}: ${cell}`);
    }
    console.log();
   }


   for (let i = 2; i <= rowCount; i++) {
    for (let j = 1; j <= colCount; j++) {
    //const header = await page.locator(`//table[@name='BookTable']//tr[1]//th[${j}]`).textContent();
      const cell = await page.locator(`//table[@name='BookTable']//tr[${i}]//td[${j}]`).textContent();
      if (cell.includes("Master In Selenium")) {
        const header = await page.locator(`//table[@name='BookTable']//tr[1]//th[4]`).textContent();
        const cell1 = await page.locator(`//table[@name='BookTable']//tr[${i}]//td[4]`).textContent();
        console.log(`${header}: ${cell1}`);
        break;
      }
    }
    console.log();
   }

})