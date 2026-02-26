import { test } from '@playwright/test';

test('Alert field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Dialog";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }

    await test.step(`Accept the Alert`, async () => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await page.waitForTimeout(5000);
            await dialog.accept();
        });

        await page.locator("//button[@id='accept']").click();
        await page.waitForTimeout(5000);
    })

    await test.step(`Dismiss the Alert & print the alert text`, async () => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await page.waitForTimeout(5000);
            await dialog.dismiss();
        });

        await page.locator("//button[@id='confirm']").click();
        await page.waitForTimeout(5000);
    })

    await test.step(`Type your name & accept`, async () => {
        page.once('dialog', async (dialog) => {
            await page.waitForTimeout(5000);
            await dialog.accept("Vicky Test");
        });

        await page.locator("//button[@id='prompt']").click();
        await page.waitForTimeout(5000);

        const enteredtext = await page.locator("//p[@id='myName']").textContent();
        console.log(enteredtext)
    })

    await test.step(`Sweet alert`, async () => {
        await page.locator("//button[@id='modern']").click();
        await page.waitForTimeout(5000);

        const sweetext = await page.locator("//p[@class='title']").textContent();
        console.log(sweetext)

        await page.locator("//button[@aria-label='close']").click();
        await page.waitForTimeout(2000);
    })

})    