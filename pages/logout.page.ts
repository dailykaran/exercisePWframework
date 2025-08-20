import {type Locator, type Page} from '@playwright/test'

export class LogoutPage {
    readonly page: Page;
    readonly menu: Locator;
    readonly signout: Locator;

    constructor(page: Page, ){
        this.page = page;
        this.menu = page.locator('button#react-burger-menu-btn');
        this.signout = page.locator('nav a#logout_sidebar_link'); 
    }

    async logout(url: string){
        await this.page.goto(url);
        //await this.page.waitForSelector('a#menu')
        await this.page.waitForLoadState('load');
        await this.menu.click();
        await this.signout.click();
        await this.page.waitForLoadState('load');
    }
} 