import { test, expect } from '@playwright/test';

test('Radio field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Toggle";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Select any one`, async () => {
        await page.locator("//input[@id='yes']").click();
        await page.waitForTimeout(5000);

        const ischk = page.locator("//input[@id='yes']");
        const vrfy = await ischk.isChecked();
        console.log("Yes is selected: ", vrfy)
    })

    await test.step(`Cofirm you can select only one radio button`, async () => {
        const yesradio = page.locator("//input[@id='one']");
        const noradio = page.locator("//input[@id='two']");

        await yesradio.check();
        await expect(yesradio).toBeChecked();
        await expect(noradio).not.toBeChecked();

        await noradio.check();
        await expect(yesradio).not.toBeChecked();
        await expect(noradio).toBeChecked();
    })

    await test.step(`Find the bug`, async () => {
        const yesradio = page.locator("//input[@id='nobug']");
        const noradio = page.locator("//input[@id='bug']");

        await yesradio.check();
        const y = await yesradio.isChecked();
        const n = await noradio.isChecked();
        if (y === true && n === false) {
            console.log("yes is checked and no is not checked.", y, n);
        }

        await noradio.check();
        const y1 = await yesradio.isChecked();
        const n1 = await noradio.isChecked();
        if (y1 === true && n1 === true) {
            console.log("bug found as both radio button can not be checked:", y1, n1);
        }
    })

    await test.step(`Find which one is selected`, async () => {
        const r1 = page.locator("//input[@id='foo']");
        const r2 = page.locator("//input[@id='notfoo']");

        const one = await r1.isChecked();
        const two = await r2.isChecked();

        if (one === true) {
            console.log("Foo is checked:", one)
        } else if (two === true) {
            console.log("Bar is checked:", two)
        } else {
            console.log("no radio is checked")
        }
    })

    await test.step(`Confirm last field is disabled`, async () => {
        const chk = page.locator("//input[@id='maybe']");
        const ischk = await chk.isDisabled();
        expect(ischk).toBe(true);
        console.log("last field is disabled:", ischk);
    })

    await test.step(`Find if the checkbox is selected?`, async () => {
        const check = page.locator("//label[text()=' Remember me ']//input");
        const ischkbox = await check.isChecked();
        expect(ischkbox).toBe(true);
        console.log("check box is selected:", ischkbox);
    })

    await test.step(`Accept the T&C`, async () => {
        const ck = page.locator("//label[text()=' I agree to the ']//input");
        const isunchkbox = await ck.isChecked();
        expect(isunchkbox).toBe(false);
        console.log("Accept the T&C is selected:", isunchkbox);

        await ck.check();
        const ischkbox = await ck.isChecked();
        expect(ischkbox).toBe(true);
        console.log("Accept the T&C is selected:", ischkbox);
    })
})