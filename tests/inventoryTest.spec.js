import {test , expect} from '@playwright/test';
import { InventoryPage } from '../pages/inventoryPage';
import {LoginPage} from '../pages/loginPage';
import data from '../test-data/userData.json';
let loginPage;
let inventoryPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto();

    await loginPage.login(
        data.data.username,
        data.data.password
    );
});
test("inventoryTest" , async ({page})=>{
    await inventoryPage.addProductToCart("Sauce Labs Backpack")
       
})
test("openCartTest" , async ({page})=>{
    await inventoryPage.openCart()  })