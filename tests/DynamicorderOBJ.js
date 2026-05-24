class DynamicorderOBJ {
    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='/dashboard/cart']");
    }

    async addToCart(dynamicorder){
        await this.page.locator(".card-body").first().waitFor();
         const count = await  this.products.count();
         console.log(count);
          for (let i = 0; i < count; i++) {

        if (await this.products.nth(i).locator("b").textContent() === dynamicorder) {

            await this.products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
     
        await this.cartButton.click();
        await this.page.locator(".cartSection").first().waitFor();
    }
}


module.exports = {DynamicorderOBJ};