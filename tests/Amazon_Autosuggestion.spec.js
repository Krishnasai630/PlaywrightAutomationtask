import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.amazon.com/');

  await page.waitForTimeout(5000);
  const title=await page.title();
  console.log(title);

  await expect(page).toHaveTitle(/Amazon/);

  await page.locator("//div//following::input[@placeholder='Search Amazon']").fill('Bags');

  await page.locator("//div[@aria-label='bagsmart']").click();

  const productCount = page.locator("//div[@data-cy='title-recipe']//following-sibling::a//span");

// wait for elements to be visible
await productCount.first().waitFor({ state: 'visible',timeout:3000 });

const count = await productCount.count();

for (let i = 0; i < count; i++) {
  const productName = await productCount.nth(i).textContent();
  console.log(productName);
}


})