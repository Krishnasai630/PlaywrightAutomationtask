import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  

   // ✅ Handle popup safely
  // ✅ Step 1: Close popup using ESC
  // await page.keyboard.press('Escape');

  // ✅ Handle login popup if it appears
  const closeBtn = page.locator('span', { hasText: '✕' });

// wait for it to appear (if it does)
try {
  await closeBtn.waitFor({ state: 'visible', timeout: 5000 });
  await closeBtn.click();
} catch {
  console.log("Popup did not appear");
}

  
  // ✅ Title validation (simplified)
  await expect(page).toHaveTitle(/Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!/);
  
// Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!/);

  // ✅ Use stable locator for search box
  const searchBox = page.getByPlaceholder('Search for Products, Brands and More').first();

  await searchBox.click();            // VERY IMPORTANT
  await searchBox.fill('headphones');
  await page.locator("//div[contains(text(),'sony')]").click();

  const headphoneProductsCount=await page.$$("//div//following::a[contains(@class,'igb')]");

  for(let i=0;i<headphoneProductsCount.length;i++)
  {
    const productName=await headphoneProductsCount[i].textContent();

    console.log(productName);
  }
})