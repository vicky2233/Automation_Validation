import { test, expect } from '@playwright/test';

test('Calendar field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Date & Time";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Select your Birthday`, async () => {
        const ty = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("selected date is:", ty);

        const act = "2025-08-06";
        const cd = page.locator("//input[@id='birthday']");
        await cd.fill(act);

        const exp = await cd.inputValue();
        const tx = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("selected date is:", tx);
        expect(exp).toBe(act);

        await cd.focus();
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('Tab');
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('Tab');
        await page.keyboard.press('ArrowUp');
        const tz = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("After adding 1M, 1D & 1Y the selected date is:", tz);
    })
})