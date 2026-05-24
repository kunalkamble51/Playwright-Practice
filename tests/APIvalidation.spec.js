const { test, expect, request } = require('@playwright/test');

const payload={userEmail:"KunalKamble51@gmail.com",userPassword:"Kunal@123"};
let tokenn;

test.beforeAll( async()=>{
    const apicontext= await request.newContext();
    const loginresponse=await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
       { data:payload}
    )
    expect(loginresponse.ok()).toBeTruthy();
    const payloadjson=await loginresponse.json();
     tokenn =payloadjson.token;
    console.log("Token"+tokenn);


})

test("@smoke order", async ({ browser }) => {
    const newcontext = await browser.newContext();
    const page = await newcontext.newPage();
    const dynamicorder = "iphone 13 pro";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const mailId = "KunalKamble51@gmail.com";
    const email = page.locator('input#userEmail');
    const pwd = page.locator('input#userPassword');
    const Register = page.locator('input#login');

    await email.fill(mailId);
    await pwd.fill("Kunal@123");
    await Register.click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body").first().waitFor();
    const products = page.locator(".card-body");

    const count = await products.count();
    console.log(count);

    for (let i = 0; i < count; i++) {

        if (await products.nth(i).locator("b").textContent() === dynamicorder) {

            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    const cartButton = page.locator("[routerlink*='/dashboard/cart']");
    await expect(cartButton).toBeVisible();
    await cartButton.click();
    await page.locator(".cartSection").first().waitFor();

    const cartvalues = page.locator(".infoWrap");

    const cartcount = await cartvalues.count();
    console.log(cartcount);

    for (let i = 0; i < cartcount; i++) {
        if (await cartvalues.locator("h3").textContent() === dynamicorder) {

            await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
            await page.getByRole('button', { name: 'Checkout' }).click();

            break;
        }
    }


    await page.locator("//div[@class='payment__cc']//div[2]//input[1]").waitFor();
    const cvvcode = await page.locator("//div[@class='payment__cc']//div[2]//input[1]");
    await cvvcode.fill("123");

    const nameoncard = await page.locator("//div[@class='payment__info']//div[3]//div[1]//input[1]");
    await nameoncard.fill("Kunal Kamble");

    const coupon = "rahulshettyacademy";
    const couponinput = await page.locator('[name="coupon"]');
    await couponinput.fill(coupon);
    //await page.locator('article:has-text("Playwright")').click();


    const applycouponbttn = page.locator('button:has-text("Apply Coupon")');
    applycouponbttn.click();
    await page.getByText('* Coupon Applied').waitFor();

    const dropdown = await page.locator("[placeholder*='Country']");
    await dropdown.pressSequentially('ind', { delay: 150 });
    await page.locator(".ta-results").waitFor();
    const option = page.locator(".ta-results button");
    const outputcount = await page.locator(".ta-results button").count();
    console.log("Country Count" + outputcount);
    expect(await page.locator("label[style*='color: lightgray; font-weight: 600']")).toHaveText(mailId);


    for (let i = 0; i < outputcount; i++) {
        let text = await option.nth(i).textContent();
        console.log(text);
        if (text === " India") {
            await option.nth(i).click();
            break;
        }
    }

    await page.locator('a:has-text("Place Order ")').click();
    await page.locator(".hero-primary").waitFor();
    expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    let finalorder = orderID.split("|")[1].split("|")[0].trim();
    console.log(finalorder);

    const ordeHisPage = page.locator("label[routerlink*='/dashboard/myorders']");

    await ordeHisPage.click();
    await page.locator(".table-bordered").waitFor();

    const orrders = page.locator("tbody .ng-star-inserted");
    const order_gis_cnt = await orrders.count();
    console.log(order_gis_cnt);
    const orderIDfromHis = await orrders.locator("th").first().textContent();
    for (let i = 0; i < order_gis_cnt; i++) {
        const row = orrders.nth(i);
        const orderId = await row.locator("th").textContent();
        // const viewBttn = row.locator("td").nth(4).locator("button");
        if (orderId.trim() === finalorder) {

            await row.getByRole('button',{name:'View'}).click();
            console.log("True");
            break;
        }
    }
     
    console.log("orderIDfromHis  " + orderIDfromHis);

    await page.pause();
})