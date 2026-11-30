
import { test, expect } from '@playwright/test';

test('static dropdown', async ({ page }) => {

    await page.goto(
        'https://practicetestautomation.com/practice-test-table/'
    );

    await page.selectOption('#sortBy', {
        label: 'Course Name'
    });

    const headers = page.locator('#courses_table thead tr th');

    const rows = page.locator('#courses_table tbody tr');

    const rowsCount = await rows.count();

    const colCount = await headers.count();

    const courseName = 'REST Assured';

    const columnName = 'Link';

    let columnIndex = -1;

    // Identify column dynamically

    for (let j = 0; j < colCount; j++) {

        const headerText = (
            await headers.nth(j).textContent()
        )?.trim();

        if (headerText === columnName) {

            columnIndex = j;
            break;
        }
    }

    if (columnIndex === -1) {
        throw new Error(
            `Column with name ${columnName} not found`
        );
    }

    // Iterate through rows

    for (let i = 0; i < rowsCount; i++) {

        let found = false;

        // Iterate through columns

        for (let j = 0; j < colCount; j++) {

            const cellText = (
                await rows.nth(i)
                    .locator('td')
                    .nth(j)
                    .textContent()
            )?.trim();

            const headerText = (
                await headers.nth(j).textContent()
            )?.trim();

            if (
                cellText?.includes(courseName) &&
                headerText === 'Course Name'
            ) {

                const link = rows.nth(i)
                    .locator('td')
                    .nth(columnIndex)
                    .locator('a');

                await expect(link).toBeVisible();

                // Capture popup

                const [newPage] = await Promise.all([

                    page.waitForEvent('popup'),

                    link.click()

                ]);

                await newPage.waitForLoadState(
                    'domcontentloaded'
                );

                // Validate heading

                const heading = newPage.locator(
                    '.ud-text-lg'
                ).first();

                await expect(heading).toContainText(
                    'Rest API test automation from scratch. Create cool REST Assured framework with Java and TestNG'
                );

                await newPage.close();

                found = true;

                break;
            }
        }

        // Exit outer loop

        if (found) {
            break;
        }
    }

    const parentHeading = page.getByText('Test Table');

    await expect(parentHeading).toBeVisible();

});

test('static dropdown', async ({ page }) => {

    await page.goto(
        'https://practicetestautomation.com/practice-test-table/'
    );

    await page.selectOption('#sortBy', {
        label: 'Course Name'
    });

    const headers = page.locator('#courses_table thead tr th');

    const rows = page.locator('#courses_table tbody tr');

    const rowsCount = await rows.count();

    const colCount = await headers.count();

    const courseName = 'REST Assured';

    const columnName = 'Link';

    let columnIndex = -1;

    // Identify column dynamically

    for (let j = 0; j < colCount; j++) {

        const headerText = (
            await headers.nth(j).textContent()
        )?.trim();

        if (headerText === columnName) {

            columnIndex = j;
            break;
        }
    }

    if (columnIndex === -1) {
        throw new Error(
            `Column with name ${columnName} not found`
        );
    }

    // Iterate through rows

    for (let i = 0; i < rowsCount; i++) {

        // Iterate through columns
     const cellText=(await rows.nth(i).locator('td').nth(1).textContent()
            )?.trim();
       if(cellText?.includes(courseName))
       {

        for (let j = 0; j < colCount; j++) {

            const cellText = (
                await rows.nth(i)
                    .locator('td')
                    .nth(j)
                    .textContent()
            )?.trim();

            const headerText = (
                await headers.nth(j).textContent()
            )?.trim();

        }

    }
    }

            
})
