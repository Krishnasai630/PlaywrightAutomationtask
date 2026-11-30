import {test,expect} from '@playwright/test';

test('static dropdown', async ({ page }) => {
  await page.goto('https://www.wikipedia.org');

   await page.waitForTimeout(3000)


  await page.selectOption('#searchLanguage',{label:'Afrikaans'})

  await page.waitForTimeout(6000)
  
  const options=await page.locator("#searchLanguage option")

  const options1=await page.locator("#searchLanguage option").count()

  for(let i=0;i<options1;i++)
  {

           const text =await options.nth(i).innerText()

          const lang=await options.nth(i).getAttribute('lang')

           console.log(`${text} ,${lang}`)
           
           
  }

})

test('List of links', async ({ page }) => {
await page.goto('https://www.wikipedia.org');

const links=await page.locator('a').all()



for(const link of links)
{
  let text=await link.innerText()

  let url=await link.getAttribute('href')

  console.log(`${text} ,${url}`)
}

})

test('seperate links in page', async ({ page }) => {
  await page.goto('https://www.wikipedia.org');

  const loc=page.getByLabel('Top languages')

  const links=await loc.locator('a').all()

  for(const link of links)
  {
    let text=await link.innerText()

    let url=await link.getAttribute('href')

    console.log(`${text} ,${url}`)
  }

})

test('suggestion dropdown search', async ({ page }) => {
  await page.goto('https://www.wikipedia.org');

  await page.locator('#searchInput').fill('wikipedia')

  await page.locator("//a[contains(@href,'Wikipedia_community')]").click()

  const text=await page.locator("#mwDA").innerText()

console.log(text)

expect(text).toContain('Wikipedia is a free online encyclopedia, created and edited by volunteers around the world and hosted by the Wikimedia Foundation.')

})
