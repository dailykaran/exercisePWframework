import {BrowserContext, type Locator, type Page} from '@playwright/test'

export class LoginPage{
    readonly page: Page;
    readonly context: BrowserContext;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitInput: Locator;

    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
        this.emailInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.submitInput = page.getByRole('button', {name: 'Login'});
    };

    async goto(url: string) {
        await this.page.goto(url);
        await this.page.waitForLoadState('load');
    }

    async login(username1: string, password1: string) {
        const authFile = ".auth/customer1.json"
        await this.emailInput.fill(username1);
        await this.passwordInput.fill(password1);
        await this.submitInput.click();
        await this.page.waitForLoadState('load', {timeout: 50000});
        await this.context.storageState({path: authFile});
    }

}

