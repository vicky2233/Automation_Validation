import { test, expect } from '@playwright/test';

test('Tabel field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Simple table";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Add all the prices and check if the total is correct`, async () => {
        const n = await page.locator("//table[@id='shopping']//tbody//td[2]").allTextContents();
        console.log(n);
        const numericV = n.map(Number);
        let total = 0;

        for (let i = 0; i < numericV.length; i++) {
            total = total + numericV[i];
        }
        console.log("total after making sum of all:", total);

        const ac = await page.locator("//table[@id='shopping']//tfoot//td[2]").textContent();
        const actual = Number(ac);
        console.log("compairing the total with the actual one:", actual);
        expect(total).toBe(actual);
    })

    await test.step(`Mark Raj as present`, async () => {
        const ismatched = page.locator("table tr", { has: page.locator('td', { hasText: 'Raj' }) });
        await ismatched.locator("input").click();

        const isk = await ismatched.locator("input").isChecked();
        console.log(isk);
        await page.waitForTimeout(5000);
    })
})