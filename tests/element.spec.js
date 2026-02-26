import { test, expect } from '@playwright/test';

test('Elements field test', async ({ page }) => {

    await page.goto("/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Find Elements";

    for (let i = 0; i < cnt; i++) {
        const txt = await srh_element.nth(i).textContent();
        if (txt.trim() === Input) {
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Type and Enter your Git username`, async () => {
        await page.locator("//input[@name='username']").fill("vicky2233");
        await page.locator("//button[@id='search']").click();
    })

    await test.step(`Assert that user has image`, async () => {
        await page.waitForTimeout(5000);
        await page.locator("//img[@class='is-rounded']").isVisible();
        const hasImage = await page.locator("//img[@class='is-rounded']").count() > 0;
        if (hasImage) {
            console.log('✅ Image found on the page.');
        } else {
            console.log('❌ No images found on the page.');
        }

        const isImageLoaded = await page.locator("//img[@class='is-rounded']").evaluate((img) => {
            return img.complete && img.naturalWidth > 0;
        });
        console.log(isImageLoaded ? '✅ Image loaded' : '❌ Image not loaded or broken');
    })

    await test.step(`Print the user name & other informations`, async () => {
        const uname = await page.locator("//p[@class='title is-4']").textContent();
        const txt = await page.locator("//p[@class='subtitle is-6 has-text-grey']").textContent();
        const location = txt.trim();

        console.log("Username: ", uname);
        console.log("Location: ", location);
    })

    await test.step(`Assert that no.of public repositories are listed correctly`, async () => {
        const public_repos = await page.locator("//p[text()='Public Repos']/following-sibling::p").textContent();
        const pr = parseInt(public_repos.trim(), 10);
        console.log("Public Repos: ", pr);

        const lnk = await page.locator("//div[@class='container mt-5']//a").count();
        console.log("Public Repos Links: ", lnk)
        expect(pr).toBe(lnk);
    })
})