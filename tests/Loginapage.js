class Loginapage {


    constructor(page) {
        this.page = page;
        this.username = page.locator('input#userEmail');
        this.pwd = page.locator('input#userPassword');
        this.Register = page.locator('input#login');

    }

    async gotologinpage() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async validlogin(mailId, pwd) {
        await this.username.fill(mailId);
        await this.pwd.fill(pwd);
        await this.Register.click();
        await this.page.waitForLoadState('networkidle');
        
    }


}

module.exports = { Loginapage };