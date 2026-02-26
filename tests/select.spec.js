import { test, expect } from '@playwright/test';

test('Select field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Drop-Down";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }

    await test.step(`Select the apple using visible text`, async () => {
        const dd = page.locator('#fruits');
        await dd.isVisible();
        await dd.selectOption({ label: 'Apple' });

        const msg = page.locator("//p[@class='subtitle']");
        const sucess = await msg.textContent();
        expect(sucess).toContain("Apple");
        console.log(sucess);
    })

    await test.step(`Select your super hero's`, async () => {
        const sh = page.locator('#superheros');
        await sh.isVisible();
        await page.selectOption('#superheros', ['Iron Man', 'Black Panther']);
        const msgg = page.locator("//div[@class='select is-multiple']/following-sibling::div//p[@class='subtitle']");
        const ms2 = await msgg.textContent();
        console.log(ms2);

        await page.waitForTimeout(3000);
        await page.selectOption('#superheros', [
            { label: 'Thor' },
            { index: 2 }
        ])
        const ms = page.locator("//div[@class='select is-multiple']/following-sibling::div//p[@class='subtitle']");
        const ms1 = await ms.textContent();
        console.log(ms1);

        await page.waitForTimeout(3000);
    })

    await test.step(`Select the last programming language and print all the options`, async () => {
        await page.reload();
        const last = await page.locator("//select[@id='lang']//option").last().getAttribute('value');
        await page.selectOption("#lang", last);
        await page.waitForTimeout(2000);
        const cnf = await page.locator("//div[@class='content ng-star-inserted']//p").textContent();
        console.log('the last programming language:', cnf);

        const first = await page.locator("//select[@id='lang']//option").first().getAttribute('value');
        await page.selectOption("#lang", first);
        await page.waitForTimeout(2000);
        const cnf1 = await page.locator("//div[@class='content ng-star-inserted']//p").textContent();
        console.log('the first programming language:', cnf1);

        const loc = await page.locator("//select[@id='lang']//option").allTextContents();
        console.log(`print all the option:`, loc);
    })

    await test.step(`Select India using value & print the selected value`, async () => {
        const Argentina = await page.inputValue("//select[@id='country']");
        console.log(`default selected country is:`, Argentina);

        await page.selectOption("#country", ['India']);
        await page.waitForTimeout(5000);

        const India = await page.inputValue("//select[@id='country']");
        console.log(`selected country by user is:`, India);
    })
})