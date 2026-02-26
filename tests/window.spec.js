import { test, expect } from '@playwright/test';

test('Window field test', async ({ context, page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Tabs";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Goto Home - 1 to 8`, async () => {

        // Click on the home button and go to new page
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            await page.locator("//button[@id='home']").click()
        ]);

        // Print the title of the page
        await newTab.waitForLoadState('load');
        const ul = await newTab.title();
        console.log("Print the title of the page:", ul);
        expect(ul).toBe("Workspace | LetCode with Koushik");

        //Close the parent window
        await page.bringToFront();
        const ur = page.url();
        if (ur === "https://letcode.in/window") {
            await page.close();
        }

        //Close the child window
        const u = newTab.url();
        if (u === "https://letcode.in/test") {
            await newTab.locator("//a[text()=' Tabs ']").click()
        }
        await newTab.waitForLoadState('load');

        //Click on the Muiltiple windows button
        await newTab.locator("//button[@id='multi']").click()
        await newTab.waitForTimeout(5000);

        const tabs = context.pages();
        console.log(`Total tabs opened: ${tabs.length}`);
        //Print all the window title and Close all the windows
        for (const [i, tab] of tabs.entries()) {
            await tab.waitForLoadState();
            const title = await tab.title();
            console.log(`Tab ${i}: Title = "${title}"`);
            await tab.close();
        }
    })
})