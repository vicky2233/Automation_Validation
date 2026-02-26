import { test, expect } from '@playwright/test';

test('Forms field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "All in One";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`All field required check`, async () => {
        const attr = ["//input[@id='firstname']", "//input[@id='lasttname']", "//input[@id='email']",
            "//input[@id='Phno']", "//input[@id='Addl1']", "//input[@id='Addl2']",
            "//input[@id='state']", "//input[@id='postalcode']", "//input[@id='Date']", "//input[@type='checkbox']"];
        const leng = attr.length;
        for (let i = 0; i < leng; i++) {
            const isrequired = await page.$eval(attr[i], el => el.required);
            console.log(isrequired);
        }
    })

    await test.step(`Enter First Name`, async () => {
        await page.locator("//input[@id='firstname']").fill("rocky");

        await page.waitForTimeout(3000);
        const inpcheck = await page.locator("//input[@id='firstname']").inputValue();
        console.log("First Name is:", inpcheck);
    })

    await test.step(`Enter Second Name`, async () => {
        await page.locator("//input[@id='lasttname']").fill("tested");

        await page.waitForTimeout(3000);
        const inpcheck = await page.locator("//input[@id='lasttname']").inputValue();
        console.log("Last Name is:", inpcheck);
    })

    await test.step(`Enter Email`, async () => {
        await page.locator("//input[@id='email']").click();
        await page.keyboard.type('yopmail.com');
        await page.keyboard.press('Tab');

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='email']").inputValue();
        console.log("Email is:", inpcheck);
    })

    await test.step(`Phone Number`, async () => {
        await page.locator("//input[@id='Phno']").fill("9809887367");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Phno']").inputValue();
        console.log("Phone Number is:", inpcheck);
    })

    await test.step(`Address Line`, async () => {
        await page.locator("//input[@id='Addl1']").fill("Fort Lee");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Addl1']").inputValue();
        console.log("Address Line is:", inpcheck);
    })

    await test.step(`Address Line 2`, async () => {
        await page.locator("//input[@id='Addl2']").fill("NJ");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Addl2']").inputValue();
        console.log("Address Line 2 is:", inpcheck);
    })

    await test.step(`State`, async () => {
        await page.locator("//input[@id='state']").fill("New Jersey");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='state']").inputValue();
        console.log("State is:", inpcheck);
    })

    await test.step(`Postal-Code`, async () => {
        await page.locator("//input[@id='postalcode']").fill("07024");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='postalcode']").inputValue();
        console.log("Postal-Code is:", inpcheck);
    })

    await test.step(`Date Of Birth`, async () => {
        await page.locator("//input[@id='Date']").fill("2025-10-08");
        await page.waitForTimeout(1000);
    })

    await test.step(`Gender Checkmark`, async () => {
        await page.locator("//input[@id='male']").click();
        await page.waitForTimeout(1000);

        const inpcheck = page.locator("//input[@id='male']")
        await expect(inpcheck).toBeChecked();
    })

    await test.step(`Checkbox terms`, async () => {
        await page.locator("//input[@type='checkbox']").click();
        await page.waitForTimeout(1000);

        const inpcheck = page.locator("//input[@type='checkbox']")
        await expect(inpcheck).toBeChecked();
    })

    await test.step(`Checkbox terms`, async () => {
        await page.locator("//input[@type='submit']").click();
        await page.waitForTimeout(3000);
    })
})