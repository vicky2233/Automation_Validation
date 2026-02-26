import { test } from '@playwright/test';

test('Input field test', async ({ page }) => {

  await page.goto('/test');
  await page.waitForLoadState('load');

  const srh_element = page.locator("//a[@class='card-footer-item']");
  const cnt = await srh_element.count();
  const Input = "Edit";

  for (let i = 0; i < cnt; i++) {
    const txt = await srh_element.nth(i).textContent();
    if (txt.trim() === Input) {
      await srh_element.nth(i).click();
      await page.waitForLoadState('load');
      break;
    }
  }

  await test.step(`Enter your full Name`, async () => {
    await page.locator("//input[@id='fullName']").fill('Vicky Test');
  })

  await test.step(`Append a text and press keyboard tab`, async () => {
    await page.locator("//input[@id='join']").click();
    await page.keyboard.type(' at testing.');
    await page.keyboard.press('Tab');
  })

  await test.step(`What is inside the text box`, async () => {
    const textbox = page.locator("//input[@id='getMe']");
    const val = await textbox.inputValue();
    console.log("value inside the text box is: ", val);
  })

  await test.step(`Clear the text`, async () => {
    await page.locator("//input[@id='clearMe']").clear()
  })

  await test.step(`Confirm edit field is disabled`, async () => {
    const disable = await page.locator("//input[@id='noEdit']").isDisabled();
    console.log("edit field is disabled: ", disable);
  })

  await test.step(`Confirm text is readonly`, async () => {
    // const inpt = page.locator("//input[@id='dontwrite']");
    // const readonly = await inpt.getAttribute('readonly');
    const read = await page.locator("//input[@id='dontwrite']").evaluate(el => el.readOnly);
    console.log("text is readonly: ", read);
  })
  await page.waitForTimeout(3000);

});