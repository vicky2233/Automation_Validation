import { test, expect } from '@playwright/test';

test('Button field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Click";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }

    await test.step(`Goto Home and come back here using driver commanda`, async () => {
        const btn = page.locator("//button[@id='home']");
        await expect(btn).toBeVisible();
        await btn.click();

        await page.waitForLoadState('load');
        const actualUrl = "https://letcode.in/";
        const verify = page.url();
        expect(verify).toBe(actualUrl);

        if (verify == actualUrl) {
            console.log("home page verified: ", verify);
        }

        await page.goBack();
        await page.waitForLoadState('load');
        const actulPage = page.url();

        expect(actulPage).toContain("button");
        console.log("back on the page: ", actulPage);
    })

    await test.step(`Get the X & Y co-ordinates`, async () => {
        const button = page.locator("//button[@id='position']");
        await button.waitFor();
        const box = await button.boundingBox();

        const { x, y } = box;
        console.log(`X and Y co-ordinates: ${x}, ${y}`);
    })

    await test.step(`Find the color of the button`, async () => {
        const colour = await page.$eval("//button[@id='color']", (el) =>
            window.getComputedStyle(el).backgroundColor
        );
        console.log("color of the buttom is: ", colour);
    })

    await test.step(`Find the height & width of the button`, async () => {
        const bttn = page.locator("//button[@id='property']");
        await bttn.waitFor();
        const box = await bttn.boundingBox();

        const { width, height } = box;
        console.log(`height & width of the button: ${height}, ${width} `);
    })

    await test.step(`Confirm button is disabled`, async () => {
        const disable = await page.locator("//button[@class='button is-info']").isDisabled();
        console.log("button is disabled: ", disable);
    })

    await test.step(`Click and Hold Button`, async () => {

        const txt = await page.locator("//button[@id='isDisabled']//h2").textContent();
        expect(txt.trim()).toBe("Button Hold!");
        console.log("button state:", txt);

        await page.locator("//h2[text()=' Button Hold!']").click({ delay: 3000 });

        const updatedtxt = await page.locator("//button[@id='isDisabled']//h2").textContent();
        expect(updatedtxt.trim()).toBe("Button has been long pressed");
        console.log("button state:", updatedtxt);
    })

})