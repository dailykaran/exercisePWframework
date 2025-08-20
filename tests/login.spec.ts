import {test, expect} from "../lib/fixtures/pages.fixtures"

test('login scenario using page object model', async({page, loginPage, context})=>{
    const baseURL = process.env.BASE_URL1;
    const userEmail = process.env.USEREMAIL1;
    const userPassword = process.env.USERPASSWORD1;
    const authFile = ".auth/customer1.json"

    await loginPage.goto(`${baseURL}`);
    await loginPage.login(`${userEmail}`, `${userPassword}`);

    await expect(page).toHaveURL(/inventory/);
    //await context.storageState({path: authFile});
})

