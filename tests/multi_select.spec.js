import { test, expect } from '@playwright/test';

test('Multi-Select field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "AUI - 4";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Let's select 😉 all`, async () => {
        const cnt = await page.locator("//div[@class='ng-star-inserted']").count();
        console.log(cnt)

        for (let i = 0; i < cnt; i++) {
            const listitem = page.locator("//div[@class='list-container']//div").nth(i);
            await listitem.click();

            await page.waitForTimeout(1000);
            await expect(listitem).toHaveClass(/selected/);
        }

    })
})