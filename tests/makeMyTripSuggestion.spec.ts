import {test,expect} from '@playwright/test';
import { format } from 'date-fns';
test('static dropdown', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/');

  const closeButton = page.locator('.commonModal__close').first();
  await closeButton.waitFor({ state: 'visible', timeout: 7000 });
  await closeButton.click();

  await page.locator('#fromCity').click()

 const FromCity=page.locator('.revampedPopularSuggestionItem')
  
  const count=await FromCity.count()

for(let i=0;i<count;i++)
{
  const city=await FromCity.locator('.revampedCityName').nth(i).textContent()

    const airport=await FromCity.locator('.revampedAirportName').nth(i).textContent()

    console.log(`${city} ,${airport}`)
}

})

test.only('List flights', async ({ page }) => {
await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 90000
});

  const closeButton = page.locator('.commonModal__close').first();
  await closeButton.waitFor({ state: 'visible', timeout: 9000 });
  await closeButton.click();

  await page.locator('#fromCity').click()

 const FromCity=page.locator('.revampedPopularSuggestionItem')
  
  const count=await FromCity.count()

for(let i=0;i<count;i++)
{

  const airport=await FromCity.locator('.revampedAirportName').nth(i).textContent()

   console.log(`${airport}`)

    if(airport?.includes('Indira Gandhi International Airport'))
    {
      FromCity.locator('.revampedAirportName').nth(i).click()

      break;

    }
}

   await page.locator('#toCity').click()

   const toCity = page.locator('.revampedPopularSuggestionItem');

const toCount = await toCity.count();


for(let i=0;i<toCount;i++)
{
  
  const airport=await toCity.locator('.revampedAirportName').nth(i).textContent()
    console.log(`${airport}`)
    if(airport?.includes('Kempegowda International Airport Bengaluru'))
      {
        toCity.locator('.revampedAirportName').nth(i).click()
        break;
      }
}


const targetDate = new Date(2026, 11, 1);

const result = format(targetDate, "MMMM yyyy").toUpperCase();

const captions = page.locator('.DayPicker-Caption');

while (true) {
    const firstMonth = await captions.nth(0).textContent();
    const secondMonth = await captions.nth(1).textContent();

    if (
        firstMonth?.trim() === result ||
        secondMonth?.trim() === result
    ) {
        break;
    }

    await page.locator('.DayPicker-NavButton--next').first().click();
}

console.log(
    await page.locator('[aria-label]').evaluateAll(elements =>
        elements
            .map(el => el.getAttribute('aria-label'))
            .filter(label => label?.includes('Dec'))
    )
);

const formattedDate = format(targetDate, "EEE MMM dd yyyy");

await page.locator(`div[aria-label="${formattedDate}"]`).click()

await page.locator('.latoBold.widgetSearchBtn').click()

//const  flightText=await page.locator("//div[@data-test='component-clusterSingleCardBody']").first().textContent()


 const flightResults = page.locator(
        "[data-test='component-clusterSingleCardBody']"
    );

    await flightResults.first().waitFor({
        state: 'visible',
        timeout: 60000
    });

    const flightCount = await flightResults.count();

    console.log('Total flights:', flightCount);

    for (let i = 0; i < flightCount; i++) {

        const flightLocator = flightResults.nth(i);

        await flightLocator.scrollIntoViewIfNeeded();

        const flight = await flightLocator.textContent();

        console.log('Flight:', flight);
    }


})
