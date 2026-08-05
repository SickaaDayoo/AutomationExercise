import { test, expect } from '../Fixtures/loginfixture.spec.ts'

import { CheckOutPage } from '../pages/CheckOutPage.ts'
import CheckOutData from '../test-data/CheckOutData.json'

CheckOutData.forEach((data) => {

    if (data.run !== "yes") return;

    test(`Checkout - ${data.product.join(' + ')}`, async ({ productPage, checkoutPage }) => {


        await test.step('Add to product to Cart', async () => {

            for(const product of data.product) {

                await productPage.AddProductAndContinue(product);
            }

        })
        


        await test.step('Go to View Cart', async () => {

            await productPage.OpenChart();

        })

        await test.step('Verify Cart Product', async () => {

            await checkoutPage.verifyCartProductCount(
                data.product.length
            );
        })

        await test.step('Proceed to Cart', async () => {

            await checkoutPage.gotoCheckOut();
        })

        await test.step('go to Payment', async () => {

            await checkoutPage.gotoOrder();

        })

        await test.step('Fill Payment', async () => {

            await checkoutPage.FillPayment(
                data.name,
                data.card,
                data.cvc,
                data.exp,
                data.year
            )
        })

        await test.step('Click Pay and Confirm Order', async () => {

            await checkoutPage.SuccessOrder();
        })

        await test.step('Logout Account', async () => {

            await checkoutPage.Logout();
        })


    })

})