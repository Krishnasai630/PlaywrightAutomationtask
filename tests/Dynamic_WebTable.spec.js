import { test, expect } from '@playwright/test';

test('static WebTable', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const title = await page.title();

   console.log(title);

   const colCount=await page.locator("//table[@id='taskTable']//tr//th").count();
   const rowCount=await page.locator("//table[@id='taskTable']//tr").count();

   const names=['Firefox','Internet Explorer','Chrome'];
 //const count=0;

 const screenshot =await page.screenshot({path:'screenshot.png',fullPage:true});
 //let count=0;
   for(let i=1;i<rowCount;i++)
   {
     
    for(let j=1;j<=colCount;j++)
    {
      const cell=await page.locator(`//table[@id='taskTable']//tr[${i}]//td[${j}]`).textContent();
      if(names.includes(cell))
      {
        const header=await page.locator(`//table[@id='taskTable']//tr[1]//th[3]`).textContent();
        const data=await page.locator(`//table[@id='taskTable']//tr[${i}]//td[3]`).textContent();
       const index = names.indexOf(cell);
       console.log(`Found ${data} in column: ${header} for cell name: ${names[index]}`);

        
      }
    }

    
   }

  })