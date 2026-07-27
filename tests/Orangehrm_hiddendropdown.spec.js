import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/OrangeHRM/);

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByText('PIM',{exact:true}).click();

  //waitForSelector(getByPlaceholder('Type for hints...').nth(0))
  
  await page.getByPlaceholder('Type for hints...').nth(0).click();
 
  await page.getByPlaceholder('Type for hints...').nth(0).fill('thu');

  await page.locator('.oxd-autocomplete-option').click();

  await page.locator("//i[contains(@class,'oxd-select-text--arrow')]").nth(0).click();

  await page.locator("//div/span[contains(text(),'Freelance')]").click();

  expect(page.locator("//div[text()='Freelance']")).toBeVisible();


  await page.locator("//i[contains(@class,'oxd-select-text--arrow')]").nth(1).click();

  await page.locator("//span[text()='Past Employees Only']").click();

  expect(page.locator("(//div[contains(@class,'oxd-select-text-input')])[2]")).toHaveText("Past Employees Only");


});