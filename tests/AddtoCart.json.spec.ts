import { test, expect } from '../Fixtures/loginfixture.spec.ts'

import ProductData from '../test-data/ProductData.json' 


ProductData.forEach((data) => {
    if (data.run !== "yes") return

    test(`Add to cart - ${data.product}`, async ({ productPage }) => {

        await test.step(`Add product ${data.product}`, async () => {

            await productPage.AddProduct(data.product);

        })

        await test.step('Successfully Added', async () => {
            
            await expect(productPage.message).toBeVisible();
        })

        await test.step('Continue Shopping', async () => {

            await productPage.ContinueShopping();
        })

        await test.step('Go to View Chart', async () => {

            await productPage.OpenChart();
        })

    })
})