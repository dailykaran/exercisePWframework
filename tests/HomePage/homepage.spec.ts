import {expect} from '@playwright/test'
import { test } from '../../lib/fixtures/pages.fixtures'
import * as allure from "allure-js-commons";

test.use({storageState: ".auth/customer1.json"})
test(`Verify the home page`, async ({loginPage})=>{
  allure.description('This test demonstrates Allure integration');
  allure.tag('smoke');
  allure.severity('minor');

    const title = await loginPage.page.title();
    console.log(`Page title on home page ${title}`);

    await loginPage.page.goto('https://www.saucedemo.com/inventory.html')
    const url = await loginPage.page.url();
    console.log(`home URL: ${url}`);
    await loginPage.page.locator('#shopping_cart_container a').click();
    await loginPage.page.waitForLoadState('networkidle');
    expect(loginPage.page.url()).toContain('cart');
    

})

