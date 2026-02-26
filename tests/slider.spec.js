import { test, expect } from '@playwright/test';

test('Slider field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "AUI - 5";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');
    const randomNum = Math.floor(Math.random() * 50) + 1;
    await test.step(`Move the slider between 1 to 50`, async () => {
        const mv = page.locator("//input[@id='generate']");
        await mv.fill(randomNum.toString());

        const ch = await page.locator("//h1[@class='subtitle has-text-info']").textContent();
        expect(ch).toContain(randomNum.toString())
        console.log(ch);
    })

    await test.step(`Click on the get countries button`, async () => {
        const bt = page.locator("//button[text()='Get Countries']");
        await bt.click();
    })

    await test.step(`Validate that countries are generated based on slider values`, async () => {
        const coun = await page.locator("//p[@class='has-text-primary-light']").textContent();
        const words = coun.split(' - ');
        console.log(words);
        const len = words.length;
        console.log(len);
        expect(len).toBe(randomNum);
    })
})