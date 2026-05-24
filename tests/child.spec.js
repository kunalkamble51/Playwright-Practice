const { test, expect } = require('@playwright/test');


test("child test cases", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const refllink = page.locator("[href*='documents-request']");
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        refllink.click()
    ])
    const text = await newpage.locator(".red").textContent();
    const arraytext=text.split("@");
    const email=arraytext[1].split(" ")[0];
    console.log(email);


})