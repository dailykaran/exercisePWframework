import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { LogoutPage } from '../../pages/logout.page'

type myPages = {
    loginPage: LoginPage
    logoutPage: LogoutPage
}
const baseURL = process.env.BASE_URL1;
const userEmail = process.env.USEREMAIL1;
const userPassword = process.env.USERPASSWORD1;
const homeURL = process.env.HOME_URL1

export const test = baseTest.extend<
myPages
>({
    loginPage: async({page, context}, use) => {
        const loginPage = new LoginPage(page, context);
        await loginPage.goto(`${baseURL}`)
        await loginPage.login(`${userEmail}`, `${userPassword}`)
        await use(loginPage)
    },
        logoutPage: async({page}, use) => {
        const logout = new LogoutPage(page);
        await logout.logout(`${homeURL}`)
        await use(logout);
    }
})

export {expect} from '@playwright/test';
