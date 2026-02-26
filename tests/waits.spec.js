import { test, expect } from '@playwright/test';

test('Waits field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Timeout";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Accept the alert`, async () => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await dialog.accept();
        });

        await page.locator("//button[@id='accept']").click();
        await page.waitForTimeout(7000);
    })
})