import { Locator, Page, expect } from '@playwright/test'


export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginbtn: Locator;
    readonly errormsg: Locator;
    readonly verifytxt: Locator;
    readonly productbtn: Locator;

    constructor (page:Page) {
        this.page = page;
        this.username = page.getByTestId('login-email');
        this.password = page.getByTestId('login-password');
        this.loginbtn = page.getByTestId('login-button');
        this.errormsg = page.getByText("Your email or password is incorrect!")
        this.verifytxt = page.getByText("Logged in as");
        this.productbtn = page.getByText("Products")

    }


    //Action

    async gotoLoginPage() {

        await this.page.goto("https://automationexercise.com/login")
    }

    async login(user: string, pass: string) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginbtn.click();
    } 

    async VerificationAccess() {

        await expect(this.verifytxt).toBeVisible()

        await this.productbtn.click()

        await expect(this.page).toHaveURL("https://automationexercise.com/products")
    

    }

    async VerificationFailed() {

        await expect(this.errormsg).toBeVisible()
    }
}
