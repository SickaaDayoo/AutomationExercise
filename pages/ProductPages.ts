import { Locator, expect, Page } from '@playwright/test'

export class ProductsPage {

    readonly page: Page;
    readonly Continuebtn: Locator;
    readonly message: Locator;

    readonly cartbtn: Locator;


    constructor(page: Page) {

        this.page = page;

        this.Continuebtn = page.getByRole('button', {name:'Continue Shopping'});

        this.message = page.getByText('Added!');

        this.cartbtn = page.getByRole('link', {name: /Cart/});



    }

    //Action

    async AddProduct(product: string) {


        const productCard = this.page
            .locator('.product-image-wrapper')
            .filter({
                has: this.page.getByText(product, { exact: true })
            })
            .first();
    
    
        await expect(productCard).toBeVisible();
    
        await productCard.hover();
    
        const addToCartBtn = productCard
            .locator('.add-to-cart')
            .first();
    
        await expect(addToCartBtn).toBeVisible();
    
        await Promise.all([
            this.page.waitForResponse(res =>
                res.url().includes('/add_to_cart/') &&
                res.status() === 200
            ),
            addToCartBtn.click(),
        ]);

    }
    


    async AddSuccessfully() {

        await expect(this.message).toBeVisible();
        
    }

    async AddProductAndContinue(product: string) {

        await this.AddProduct(product);
    
        await this.AddSuccessfully();
    
        await this.ContinueShopping();
    }

    async ContinueShopping() {

        await this.Continuebtn.click();
        await expect(this.message).toBeHidden();
    }

    async OpenChart() {

        await this.cartbtn.click();

        await expect(this.page).toHaveURL('https://automationexercise.com/view_cart')
    }

}