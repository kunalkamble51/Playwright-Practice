const { test, expect } = require('@playwright/test');
const { error } = require('node:console');

test("My first test case", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.google.com/");
    console.log(page.title);

})

test("Second test case", async ({ page }) => {

    await page.goto("https://www.youtube.com/");
    await expect(page).toHaveTitle("YouTube");

})

test("Login Page", async ({ page }) => {

    const userName = page.locator('#username');
    const passWord = page.locator("[type='password']");
    const loginbttn = page.locator("#signInBtn");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await userName.fill("kunal");
    await passWord.fill("Learning@830$3mK2");
    await loginbttn.click();

    console.log(await page.locator("[style*='block']").innerText());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await loginbttn.click();

    console.log(await page.locator('.card-body a').first().innerText());
    console.log(await page.locator('.card-body a').nth(1).innerText());
    console.log(await page.locator('.card-body a').nth(2).innerText());
    console.log(await page.locator('.card-body a').nth(3).innerText());

})



test.only("Register and login", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect(page.locator('.login-title')).toContainText('Log in');

    const frglink = page.locator('.text-reset');
    await frglink.click();
    await expect(page.locator('.login-title')).toContainText('Register');
    const firstname = page.locator('input#firstName');
    const lastname = page.locator('input#lastName');
    const email = page.locator('input#userEmail');
    const mobile = page.locator('input#userMobile');
    const pwd = page.locator('input#userPassword');
    const confirmpwd = page.locator('input#confirmPassword');
    const checkbox = page.locator('input[type="checkbox"]');
    const Register = page.locator('input#login');
    await page.locator('#login')
    await firstname.fill("Kunal");
    await lastname.fill("Kamble");
    await email.fill("KunalKamble787@gmail.com");
    await mobile.fill("9876543210")
    await pwd.fill("Kunal@123");
    await confirmpwd.fill("Kunal@123");
    await checkbox.click();
    await Register.click();

    const loginbttn = page.locator('button:has-text("Login")');
    await loginbttn.click();


    await expect(page.locator('.login-title')).toContainText('Log in');
    await email.fill("KunalKamble51@gmail.com");
    await pwd.fill("Kunal@123");
    await Register.click();

    console.log(await page.locator('.card-body b').first().innerText());





})