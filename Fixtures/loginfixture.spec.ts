    import { test as base } from "@playwright/test"
    import { LoginPage } from "../pages/LoginPages"
    import { ProductsPage } from "../pages/ProductPages"
    import { CheckOutPage } from "../pages/CheckOutPage"

    type MyFixtures = {

        loginPage: LoginPage;
        productPage: ProductsPage;
        checkoutPage: CheckOutPage;
    };

    export const test = base.extend<MyFixtures>({

        loginPage: async ({ page }, use) => {

            const loginPage = new LoginPage(page);

            await loginPage.gotoLoginPage();

            await loginPage.login(
                'babaaaa@gmail.com',
                'baba'
            )


            await use(loginPage)
        },

        productPage: async ({ page, loginPage }, use) => {

            const productPage = new ProductsPage(page);


            await use(productPage)
        },

        checkoutPage: async ({ page, productPage }, use) => {

            const checkoutPage = new CheckOutPage(page);

            await use(checkoutPage)
        }


    })

    export { expect } from "@playwright/test"