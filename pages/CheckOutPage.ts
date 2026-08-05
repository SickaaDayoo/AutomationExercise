import { Locator, expect, Page} from '@playwright/test'

export class CheckOutPage {

    readonly page: Page;
    readonly checkbtn: Locator;
    readonly orderbtn: Locator;

    readonly name: Locator;
    readonly card: Locator;
    readonly cvc: Locator;
    readonly exp: Locator;
    readonly year: Locator;

    readonly paybtn: Locator;

    readonly success: Locator;

    readonly cartrows: Locator;
    
    readonly logoutbtn: Locator;




    constructor(page:Page) {

        this.page = page;
        this.checkbtn = page.getByText('Proceed To Checkout');
        this.orderbtn = page.getByText('Place Order');

        this.name = page.getByTestId('name-on-card');
        this.card = page.getByTestId('card-number');
        this.cvc = page.getByTestId('cvc');
        this.exp = page.getByTestId('expiry-month');
        this.year = page.getByTestId('expiry-year');

        this.paybtn = page.getByTestId('pay-button');

        this.success = page.getByText('Congratulations! Your order has been confirmed!');

        this.cartrows = page.locator('#cart_info_table tr[id^="product-"]');

        this.logoutbtn = page.getByRole('link', {name: /Logout/});





    } 

    async verifyCartProductCount(expectedCount: number) {

        await expect(this.cartrows).toHaveCount(expectedCount);
    }

    async gotoCheckOut() {

        await this.checkbtn.click();

        await expect(this.page).toHaveURL('https://automationexercise.com/checkout')
    }

    async gotoOrder() {

        await this.orderbtn.click();

        await expect(this.page).toHaveURL('https://automationexercise.com/payment');
    }

    async FillPayment(name: string, card: string, cvc: string, exp: string, year: string) {

        await this.name.fill(name);
        await this.card.fill(card);
        await this.cvc.fill(cvc);
        await this.exp.fill(exp);
        await this.year.fill(year);
    }

    async SuccessOrder() {

        await this.paybtn.click();

        await expect(this.success).toBeVisible();
    }

    async Logout() {

        await this.logoutbtn.click();

        await expect(this.page).toHaveURL('https://automationexercise.com/login');
    }



}