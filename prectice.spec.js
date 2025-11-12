import { expect, selectors, test } from '@playwright/test'
import path from 'path';
import fs from 'fs';
import { assert } from 'console';
import { text } from 'stream/consumers';

test('Input field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Edit";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }
    
    await test.step(`Enter your full Name`, async() => {
        await page.locator("//input[@id='fullName']").fill('Vicky Gamit');
    })
    
    await test.step(`Append a text and press keyboard tab`, async() => {
        await page.locator("//input[@id='join']").click();
        await page.keyboard.type(' at testing.');
        await page.keyboard.press('Tab');
    })
    
    await test.step(`What is inside the text box`, async() => {
        const textbox = page.locator("//input[@id='getMe']");
        const val = await textbox.inputValue();
        console.log("value inside the text box is: ", val);
    })
    
    await test.step(`Clear the text`, async() => {
        await page.locator("//input[@id='clearMe']").clear()
    })
    
    await test.step(`Confirm edit field is disabled`, async() => {
        const disable = await page.locator("//input[@id='noEdit']").isDisabled();
        console.log("edit field is disabled: ", disable);
    })
    
    await test.step(`Confirm text is readonly`, async() => {
       // const inpt = page.locator("//input[@id='dontwrite']");
       // const readonly = await inpt.getAttribute('readonly');
       const read = await page.locator("//input[@id='dontwrite']").evaluate(el => el.readOnly);
        console.log("text is readonly: ",read);
    })
    await page.waitForTimeout(3000);

});

test('Button field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Click";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }
    
    await test.step(`Goto Home and come back here using driver commanda`, async() => {
        const btn = page.locator("//button[@id='home']");
        await expect(btn).toBeVisible();
        await btn.click();

        await page.waitForLoadState('load');
        const actualUrl = "https://letcode.in/";
        const verify = page.url();
        expect(verify).toBe(actualUrl);

        if(verify == actualUrl){
            console.log("home page verified: ",verify);
        }

        await page.goBack();
        await page.waitForLoadState('load');
        const actulPage = page.url();

        expect(actulPage).toContain("button");
        console.log("back on the page: ", actulPage);
    })

    await test.step(`Get the X & Y co-ordinates`, async() => {
        const button = page.locator("//button[@id='position']");
        await button.waitFor();
        const box = await button.boundingBox();

        const { x, y } = box;
        console.log(`X and Y co-ordinates: ${x}, ${y}`);
    })

    await test.step(`Find the color of the button`, async() => {
        const colour = await page.$eval("//button[@id='color']", (el) =>
            window.getComputedStyle(el).backgroundColor
        );
        console.log("color of the buttom is: ", colour);
    })

    await test.step(`Find the height & width of the button`, async() => {
        const bttn = page.locator("//button[@id='property']");
        await bttn.waitFor();
        const box = await bttn.boundingBox();

        const { width, height } = box;
        console.log(`height & width of the button: ${height}, ${width} `);
    })

    await test.step(`Confirm button is disabled`, async() => {
        const disable = await page.locator("//button[@class='button is-info']").isDisabled();
        console.log("button is disabled: ", disable);
    })
    
    await test.step(`Click and Hold Button`, async() => {

        const txt = await page.locator("//button[@id='isDisabled']//h2").textContent();
        expect(txt.trim()).toBe("Button Hold!");
        console.log("button state:",txt);

        await page.locator("//h2[text()=' Button Hold!']").click({ delay: 3000 });

        const updatedtxt = await page.locator("//button[@id='isDisabled']//h2").textContent();
        expect(updatedtxt.trim()).toBe("Button has been long pressed");
        console.log("button state:",updatedtxt);
    })
    
})

test('Select field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Drop-Down";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }
    
    await test.step(`Select the apple using visible text`, async() => {
        const dd = page.locator('#fruits');
        await dd.isVisible();
        await dd.selectOption({ label:'Apple' });

        const msg = page.locator("//p[@class='subtitle']");
        const sucess = await msg.textContent();
        expect(sucess).toContain("Apple");
        console.log(sucess);
    })

    await test.step(`Select your super hero's`, async() => {
        const sh = page.locator('#superheros');
        await sh.isVisible();
        await page.selectOption('#superheros', ['Iron Man', 'Black Panther']);
        const msgg = page.locator("//div[@class='select is-multiple']/following-sibling::div//p[@class='subtitle']");
        const ms2 = await msgg.textContent();
        console.log(ms2);

        await page.waitForTimeout(3000);
        await page.selectOption('#superheros',[
            { label:'Thor'},
            { index: 2}
        ])
        const ms = page.locator("//div[@class='select is-multiple']/following-sibling::div//p[@class='subtitle']");
        const ms1 = await ms.textContent();
        console.log(ms1);
        
        await page.waitForTimeout(3000);
    })

    await test.step(`Select the last programming language and print all the options`, async() => {
        await page.reload();
        const last = await page.locator("//select[@id='lang']//option").last().getAttribute('value');
        await page.selectOption("#lang", last);
        await page.waitForTimeout(2000);
        const cnf = await page.locator("//div[@class='content ng-star-inserted']//p").textContent();
        console.log('the last programming language:',cnf);

        const first = await page.locator("//select[@id='lang']//option").first().getAttribute('value');
        await page.selectOption("#lang", first);
        await page.waitForTimeout(2000);
        const cnf1 = await page.locator("//div[@class='content ng-star-inserted']//p").textContent();
        console.log('the first programming language:',cnf1);

        const loc = await page.locator("//select[@id='lang']//option").allTextContents();
        console.log(`print all the option:`,loc);
    })

    await test.step(`Select India using value & print the selected value`, async() => {
        const Argentina = await page.inputValue("//select[@id='country']");
        console.log(`default selected country is:`,Argentina);

        await page.selectOption("#country", ['India']);
        await page.waitForTimeout(5000);
        
        const India = await page.inputValue("//select[@id='country']");
        console.log(`selected country by user is:`,India);
    })
})

test('Alert field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Dialog";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }
    
    await test.step(`Accept the Alert`, async() => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await page.waitForTimeout(5000);
            await dialog.accept();
        });
        
        await page.locator("//button[@id='accept']").click();
        await page.waitForTimeout(5000);
    })

    await test.step(`Dismiss the Alert & print the alert text`, async() => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await page.waitForTimeout(5000);
            await dialog.dismiss();
        });

        await page.locator("//button[@id='confirm']").click();
        await page.waitForTimeout(5000);
    })

    await test.step(`Type your name & accept`, async() => {
        page.once('dialog', async (dialog) => {
            await page.waitForTimeout(5000);
            await dialog.accept("Vicky Gamit");
        });

        await page.locator("//button[@id='prompt']").click();
        await page.waitForTimeout(5000);

        const enteredtext = await page.locator("//p[@id='myName']").textContent();
        console.log(enteredtext)
    })

    await test.step(`Sweet alert`, async() => {
        await page.locator("//button[@id='modern']").click();
        await page.waitForTimeout(5000);

        const sweetext = await page.locator("//p[@class='title']").textContent();
        console.log(sweetext)

        await page.locator("//button[@aria-label='close']").click();
        await page.waitForTimeout(2000);
    })

})    

test('Frame field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Inner HTML";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            await page.waitForLoadState('load');
            break;
        }
    }
    
    await test.step(`Enter Details in Iframe`, async() => {
        await page.waitForLoadState('load');
        const frame = page.frameLocator("//iframe[@id='firstFr']");
        await frame.locator("//input[@name='fname']").fill("Vicky");
        await page.waitForTimeout(3000);
        await frame.locator("//input[@name='lname']").fill("Gamit");
        await page.waitForTimeout(3000);

        const successtxt = await frame.locator("//p[@class='title has-text-info']").textContent();
        console.log("input value in iframe is:",successtxt)
    })

    await test.step(`Enter Details in Nested Iframe`, async() => {
        const frame = page.frameLocator("//iframe[@id='firstFr']");
        const nestedframe = frame.frameLocator("//iframe[@src='innerframe']");
        const ipt = nestedframe.locator("//input[@name='email']");
        
        await ipt.fill("vicky@yopmail.com");
        const val = await ipt.inputValue();
        console.log("input value in nested iframe is:",val)
        await page.waitForTimeout(3000);
    })
})

test('Radio field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Toggle";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Select any one`, async() => {
        await page.locator("//input[@id='yes']").click();
        await page.waitForTimeout(5000);

        const ischk = page.locator("//input[@id='yes']");
        const vrfy = await ischk.isChecked();
        console.log("Yes is selected: ",vrfy)
    })

    await test.step(`Cofirm you can select only one radio button`, async() => {
        const yesradio = page.locator("//input[@id='one']");
        const noradio = page.locator("//input[@id='two']");

        await yesradio.check();
        await expect(yesradio).toBeChecked();
        await expect(noradio).not.toBeChecked();

        await noradio.check();
        await expect(yesradio).not.toBeChecked();
        await expect(noradio).toBeChecked();
    })

    await test.step(`Find the bug`, async() => {
        const yesradio = page.locator("//input[@id='nobug']");
        const noradio = page.locator("//input[@id='bug']");

        await yesradio.check();
        const y = await yesradio.isChecked();
        const n = await noradio.isChecked();
        if(y === true && n === false){
            console.log("yes is checked and no is not checked.", y, n);  
        }

        await noradio.check();
        const y1 = await yesradio.isChecked();
        const n1 = await noradio.isChecked();
        if(y1 === true && n1 === true){
            console.log("bug found as both radio button can not be checked:", y1 , n1);  
        }
    })    

    await test.step(`Find which one is selected`, async() => {
        const r1 = page.locator("//input[@id='foo']");
        const r2 = page.locator("//input[@id='notfoo']");

        const one = await r1.isChecked();
        const two = await r2.isChecked();

        if(one === true){
            console.log("Foo is checked:", one)
        } else if(two === true){
            console.log("Bar is checked:", two)
        } else {
            console.log("no radio is checked")
        }
    })

    await test.step(`Confirm last field is disabled`, async() => {
        const chk = page.locator("//input[@id='maybe']");
        const ischk = await chk.isDisabled();
        expect(ischk).toBe(true);
        console.log("last field is disabled:",ischk);
    })

    await test.step(`Find if the checkbox is selected?`, async() => {
        const check = page.locator("//label[text()=' Remember me ']//input");
        const ischkbox = await check.isChecked();
        expect(ischkbox).toBe(true);
        console.log("check box is selected:",ischkbox);
    })

    await test.step(`Accept the T&C`, async() => {
        const ck = page.locator("//label[text()=' I agree to the ']//input");
        const isunchkbox = await ck.isChecked();
        expect(isunchkbox).toBe(false);
        console.log("Accept the T&C is selected:",isunchkbox);

        await ck.check();
        const ischkbox = await ck.isChecked();
        expect(ischkbox).toBe(true);
        console.log("Accept the T&C is selected:",ischkbox);
    })
})

test('Window field test', async({context, page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Tabs";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Goto Home - 1 to 8`, async() => {

        // Click on the home button and go to new page
        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            await page.locator("//button[@id='home']").click()
        ]);

        // Print the title of the page
        await newTab.waitForLoadState('load');
        const ul = await newTab.title();
        console.log("Print the title of the page:",ul);    
        expect(ul).toBe("Workspace | LetCode with Koushik");

        //Close the parent window
        await page.bringToFront();
        const ur = page.url();
        if(ur === "https://letcode.in/window"){
            await page.close();
        }

        //Close the child window
        const u = newTab.url();
        if(u === "https://letcode.in/test"){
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

test('Elements field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Find Elements";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Type and Enter your Git username`, async() => {
        await page.locator("//input[@name='username']").fill("devdeep");
        await page.locator("//button[@id='search']").click();
    })

    await test.step(`Assert that user has image`, async() => {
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

    await test.step(`Print the user name & other informations`, async() => {
        const uname = await page.locator("//p[@class='title is-4']").textContent();
        const txt = await page.locator("//p[@class='subtitle is-6 has-text-grey']").textContent();
        const location = txt.trim();

        console.log("Username: ",uname);
        console.log("Location: ",location);
    })    

    await test.step(`Assert that no.of public repositories are listed correctly`, async() => {
        const public_repos = await page.locator("//p[text()='Public Repos']/following-sibling::p").textContent();
        const pr = parseInt(public_repos.trim(),10);
        console.log("Public Repos: ",pr);

        const lnk = await page.locator("//div[@class='container mt-5']//a").count();
        console.log("Public Repos Links: ",lnk)
        expect(pr).toBe(lnk);
    })    
})    

test('Multi-Select field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "AUI - 4";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Let's select 😉 all`, async() => {
        const cnt = await page.locator("//div[@class='ng-star-inserted']").count();
        console.log(cnt)
        
        for(let i=0; i<cnt ; i++){
            const listitem = page.locator("//div[@class='list-container']//div").nth(i);
            await listitem.click();

            await page.waitForTimeout(1000);
            await expect(listitem).toHaveClass(/selected/);
          }
          
    })
})

test('Slider field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "AUI - 5";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');
    const randomNum = Math.floor(Math.random() * 50) + 1;
    await test.step(`Move the slider between 1 to 50`, async() => {
        const mv = page.locator("//input[@id='generate']");
        await mv.fill(randomNum.toString());

        const ch = await page.locator("//h1[@class='subtitle has-text-info']").textContent();
        expect(ch).toContain(randomNum.toString())
        console.log(ch);
    })

    await test.step(`Click on the get countries button`, async() => {
        const bt = page.locator("//button[text()='Get Countries']");
        await bt.click();
    })

    await test.step(`Validate that countries are generated based on slider values`, async() => {
        const coun = await page.locator("//p[@class='has-text-primary-light']").textContent();
        const words = coun.split(' - ');
        console.log(words);
        const len = words.length;
        console.log(len);
        expect(len).toBe(randomNum);
    })
})  

test('Waits field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Timeout";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Accept the alert`, async() => {
        page.once('dialog', async (dialog) => {
            console.log('Alert message:', dialog.message());
            await dialog.accept();
        });

        await page.locator("//button[@id='accept']").click();
        await page.waitForTimeout(7000);
    })
})

test('Tabel field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Simple table";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Add all the prices and check if the total is correct`, async() => {
        const n = await page.locator("//table[@id='shopping']//tbody//td[2]").allTextContents();
        console.log(n);
        const numericV = n.map(Number);
        let total = 0;

        for(let i=0;i<numericV.length; i++){
            total = total + numericV[i];
        }
        console.log("total after making sum of all:",total);

        const ac = await page.locator("//table[@id='shopping']//tfoot//td[2]").textContent();
        const actual = Number(ac);
        console.log("compairing the total with the actual one:",actual);
        expect(total).toBe(actual);
    })

    await test.step(`Mark Raj as present`, async() => {
        const ismatched = page.locator("table tr", {has: page.locator('td', {hasText:'Raj'})});
        await ismatched.locator("input").click();

        const isk = await ismatched.locator("input").isChecked();
        console.log(isk);
        await page.waitForTimeout(5000);
    })

    await test.step(`Check if the sorting is working properly`, async() => {
        
    })
})

test('Calendar field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "Date & Time";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Select your Birthday`, async() => {
        const ty = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("selected date is:",ty);

        const act = "2025-08-06";
        const cd = page.locator("//input[@id='birthday']");
        await cd.fill(act);

        const exp = await cd.inputValue();
        const tx = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("selected date is:",tx);
        expect(exp).toBe(act);

        await cd.focus();
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('Tab');
        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('Tab');
        await page.keyboard.press('ArrowUp');
        const tz = await page.locator("//p[@class='label pt-3']").textContent();
        console.log("After adding 1M, 1D & 1Y the selected date is:",tz);
    })
})

test('File field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "File management";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`Upload your file and check`, async() => {
        await page.locator("//input[@class='file-input']").setInputFiles(path.join(__dirname, '../test.webp'));
        await page.waitForTimeout(2000);

        const mstxt = await page.locator("//p[@class='label ng-star-inserted']").textContent();
        console.log(mstxt);
    })
    
    await test.step(`Download your files`, async() => {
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

    await test.step(`Download your file and check if it is there or not`, async() => {
        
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

test('Forms field test', async({page}) => {

    await page.goto("https://letcode.in/test");
    await page.waitForLoadState('load');

    const srh_element = page.locator("//a[@class='card-footer-item']");
    const cnt = await srh_element.count();
    const Input = "All in One";

    for(let i=0; i<cnt; i++){
    const txt = await srh_element.nth(i).textContent();
        if(txt.trim() === Input){
            await srh_element.nth(i).click();
            break;
        }
    }
    await page.waitForLoadState('load');

    await test.step(`All field required check`, async() => {
        const attr = ["//input[@id='firstname']", "//input[@id='lasttname']", "//input[@id='email']", 
                    "//input[@id='Phno']", "//input[@id='Addl1']", "//input[@id='Addl2']",
                    "//input[@id='state']", "//input[@id='postalcode']", "//input[@id='Date']", "//input[@type='checkbox']"];
        const leng = attr.length;
        for(let i=0; i<leng ; i++){
            const isrequired = await page.$eval(attr[i], el => el.required);
            console.log(isrequired);
        }
    })

    await test.step(`Enter First Name`, async() => {
        await page.locator("//input[@id='firstname']").fill("rocky");

        await page.waitForTimeout(3000);
        const inpcheck = await page.locator("//input[@id='firstname']").inputValue();
        console.log("First Name is:",inpcheck);
    })

    await test.step(`Enter Second Name`, async() => {
        await page.locator("//input[@id='lasttname']").fill("tested");

        await page.waitForTimeout(3000);
        const inpcheck = await page.locator("//input[@id='lasttname']").inputValue();
        console.log("Last Name is:",inpcheck);
    })

    await test.step(`Enter Email`, async() => {
        await page.locator("//input[@id='email']").click();
        await page.keyboard.type('yopmail.com');
        await page.keyboard.press('Tab');

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='email']").inputValue();
        console.log("Email is:",inpcheck);
    })

    await test.step(`Phone Number`, async() => {
        await page.locator("//input[@id='Phno']").fill("9809887367");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Phno']").inputValue();
        console.log("Phone Number is:",inpcheck);
    })

    await test.step(`Address Line`, async() => {
        await page.locator("//input[@id='Addl1']").fill("Fort Lee");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Addl1']").inputValue();
        console.log("Address Line is:",inpcheck);
    })

    await test.step(`Address Line 2`, async() => {
        await page.locator("//input[@id='Addl2']").fill("NJ");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='Addl2']").inputValue();
        console.log("Address Line 2 is:",inpcheck);
    })

    await test.step(`State`, async() => {
        await page.locator("//input[@id='state']").fill("New Jersey");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='state']").inputValue();
        console.log("State is:",inpcheck);
    })

    await test.step(`Postal-Code`, async() => {
        await page.locator("//input[@id='postalcode']").fill("07024");

        await page.waitForTimeout(1000);
        const inpcheck = await page.locator("//input[@id='postalcode']").inputValue();
        console.log("Postal-Code is:",inpcheck);
    })

    // await test.step(`Country Selected`, async() => {
    //     await page.selectOption('#country', 'United States');
    //     await page.waitForTimeout(1000);
    // })  

    await test.step(`Date Of Birth`, async() => {
        await page.locator("//input[@id='Date']").fill("2025-10-08");
        await page.waitForTimeout(1000);
    })

    await test.step(`Gender Checkmark`, async() => {
        await page.locator("//input[@id='male']").click();
        await page.waitForTimeout(1000);
        
        const inpcheck = page.locator("//input[@id='male']")
        await expect(inpcheck).toBeChecked();
    })

    await test.step(`Checkbox terms`, async() => {
        await page.locator("//input[@type='checkbox']").click();
        await page.waitForTimeout(1000);
        
        const inpcheck = page.locator("//input[@type='checkbox']")
        await expect(inpcheck).toBeChecked();
    })

    await test.step(`Checkbox terms`, async() => {
        await page.locator("//input[@type='submit']").click();
        await page.waitForTimeout(3000);
    })
})
