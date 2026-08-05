import { test, expect } from '../Fixtures/loginfixture.spec.ts'

import { LoginPage } from '../pages/LoginPages'

import LoginData from '../test-data/LoginData.json'

LoginData.forEach((data) => {

    if (!data.run) return;

    test (`Login - ${data.username}`, async ({page}) => {

        const loginPage = new LoginPage(page);

        await test.step('Browse to automationexercise.com/login', async () => {

            await loginPage.gotoLoginPage();
        })

        await test.step(`Input Valid Credentials ${data.username}`, async () => {
            await loginPage.login(data.username, data.password);
        })
        
        await test.step('Verify Credentials', async () => {

            if (data.expected === "success") {

                await loginPage.VerificationAccess();
            }
            else {
                await loginPage.VerificationFailed();
            }
        })
        


    })

})