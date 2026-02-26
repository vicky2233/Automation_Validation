import { test } from '@playwright/test';

test('Frame field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Inner HTML";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }

    await test.step(`Enter Details in Iframe`, async () => {
        await page.waitForLoadState('load');
        const frame = page.frameLocator("//iframe[@id='firstFr']");
        await frame.locator("//input[@name='fname']").fill("Vicky");
        await page.waitForTimeout(3000);
        await frame.locator("//input[@name='lname']").fill("Test");
        await page.waitForTimeout(3000);

        const successtxt = await frame.locator("//p[@class='title has-text-info']").textContent();
        console.log("input value in iframe is:", successtxt)
    })

    await test.step(`Enter Details in Nested Iframe`, async () => {
        const frame = page.frameLocator("//iframe[@id='firstFr']");
        const nestedframe = frame.frameLocator("//iframe[@src='innerframe']");
        const ipt = nestedframe.locator("//input[@name='email']");

        await ipt.fill("victest@yopmail.com");
        const val = await ipt.inputValue();
        console.log("input value in nested iframe is:", val)
        await page.waitForTimeout(3000);
    })
})