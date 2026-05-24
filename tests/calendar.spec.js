const { test, expect } = require('@playwright/test');

test("Calendar Test", async ({ page }) => {
    const date = "31";
    const month = "12";
    const year = "2027";
    const expectedValue = [month, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    const datePrint = await page.locator('.react-date-picker__inputGroup').textContent();
    console.log(datePrint);
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    const buttons = page.locator(".react-calendar__year-view button");
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
        if (i == (month - 1)) {
            buttons.nth(i).click();
        }
    }
    const dates = page.locator(".react-calendar__month-view__days");
    await dates.getByText(date).click();
    const calendar__month = (await page.locator('.react-date-picker__inputGroup__input'));
    for (let i = 0; i < expectedValue.length; i++) {
        const liveValue = await calendar__month.nth(i).getAttribute("value");
        expect(liveValue).toEqual(expectedValue[i]);
    }
    await page.pause();
})