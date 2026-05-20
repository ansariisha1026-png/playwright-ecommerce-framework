import{test , expect} from '@playwright/test';
import { InventoryPage } from '../pages/inventoryPage';
import {LoginPage} from '../pages/loginPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import data from '../test-data/userData.json';
let loginPage;
let inventoryPage;
let cartPage;
let checkoutPage;
test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);    
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
    await loginPage.login(
        data.data.username,
        data.data.password
    );
}); 
test("checkoutTest" , async ({page})=>{
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.openCart();     
    await cartPage.verifyCartItems();
    await checkoutPage.checkout(    
        data.checkoutData.firstName,
        data.checkoutData.lastName,
        data.checkoutData.postalCode
       
    );
})      
