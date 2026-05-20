import { expect } from "@playwright/test";
export class InventoryPage{
    constructor(page){
        this.page = page;
        //this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
   
    }

async goto(){
    await this.page.goto("https://www.saucedemo.com/inventory.html");
}

async addProductToCart(productName) {

   const product = this.page.locator( '.inventory_item').filter({ hasText: productName});

   await product.getByRole('button', {name: 'Add to cart'}).click();

}

async addMultipleProductsToCart(productNames) {
    for(const product of productNames){
        await this.addProductToCart(product);
    
    }

}

async openCart(){
    await this.cartIcon.click();
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html");
}

}
