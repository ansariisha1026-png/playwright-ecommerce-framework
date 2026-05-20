import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

import data from '../test-data/userData.json';

let loginPage;
let inventoryPage;
let cartPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    inventoryPage = new InventoryPage(page);

    cartPage = new CartPage(page);

    await loginPage.goto();

    await loginPage.login(
        data.data.username,
        data.data.password
    );
});
test("verifyCartItemsTest", async ({ page }) => {

    await inventoryPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    await inventoryPage.openCart();

    await cartPage.verifyCartItems();
});

test("removeItemTest", async ({ page }) => {

    await inventoryPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    await inventoryPage.openCart();

    await cartPage.removeItem();
});

test('Add Multiple Products',async () => {

   const products = [

      'Sauce Labs Backpack',

      'Sauce Labs Bike Light',

      'Sauce Labs Bolt T-Shirt'

   ];

   await inventoryPage.addMultipleProductsToCart(products);
   await expect(inventoryPage.cartBadge).toHaveText('3');
   await inventoryPage.openCart();
   await cartPage.validateProductsInCart(products);

});

test('Remove Multiple Products',async () => {

   const products = [

      'Sauce Labs Backpack',

      'Sauce Labs Bike Light'

   ];

   await inventoryPage.addMultipleProductsToCart(products);

   await inventoryPage.openCart();

   await cartPage.removeMultipleProducts(products);
await expect(cartPage.cartItems).toHaveCount(0);
});


