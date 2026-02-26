import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('File field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "File management";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Upload your file and check`, async () => {
        await page.locator("//input[@class='file-input']").setInputFiles(path.join(__dirname, '../test.webp'));
        await page.waitForTimeout(2000);

        const mstxt = await page.locator("//p[@class='label ng-star-inserted']").textContent();
        console.log(mstxt);
    })

    await test.step(`Download your files`, async () => {
        const promisedownload = page.waitForEvent('download');
        await page.locator("//a[@id='xls']").click();
        const xl = await promisedownload;

        await xl.saveAs('tests' + xl.suggestedFilename());
        await page.waitForTimeout(2000);

        const promisedownload1 = page.waitForEvent('download');
        await page.locator("//a[@id='txt']").click();
        const x2 = await promisedownload1;

        await x2.saveAs('tests' + x2.suggestedFilename());
        await page.waitForTimeout(2000);
    })

    await test.step(`Download your file and check if it is there or not`, async () => {

        const [down] = await Promise.all([
            page.waitForEvent('download'),
            page.locator("//a[@id='pdf']").click(),
        ])

        const pat = path.resolve(__dirname, '../', down.suggestedFilename());
        await down.saveAs(pat);

        expect(fs.existsSync(pat)).toBe(true);
        console.log(fs.existsSync(pat));
        await page.waitForTimeout(2000);
    })
})