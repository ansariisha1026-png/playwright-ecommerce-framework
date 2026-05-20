import { InventoryPage } from "./inventoryPage"; 
import {expect} from "@playwright/test";   
export class CartPage{
    constructor(page){
        this.page = page;
        
        this.cartItems = page.locator(' .inventory_item_name');
        // this.removeButton = page.locator('#remove-sauce-labs-backpack')
        //this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }
async goto(){
    await this.page.goto("https://www.saucedemo.com/cart.html");    
}
async verifyCartItems() {

    await expect(this.cartItems) .toHaveText("Sauce Labs Backpack");
}
// async removeItem() {

//     await this.removeButton.click();

//     await expect(this.page.locator('.cart_item'))
//     .toHaveCount(0);
// }

async validateProductsInCart(products){
    for(const product of products){
        await expect(this.cartItems).toContainText([
   'Sauce Labs Backpack',
   'Sauce Labs Bike Light',
   'Sauce Labs Bolt T-Shirt'
]);
        
    }
}
async removeProduct(productName) {

   const product = this.page.locator( '.cart_item').filter({hasText: productName});

   await product.getByRole('button', {name: 'Remove'}).click();

}
async removeMultipleProducts(products) {

   for(const product of products) {

      await this.removeProduct(product);

   }

}
}