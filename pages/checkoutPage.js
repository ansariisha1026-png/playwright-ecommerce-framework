import { expect } from "@playwright/test";
export class CheckoutPage{
    constructor(page){
        this.page = page ;
        this.checkoutButton = page.getByRole("button" , {name : "checkout"});
         this.firstNameInput = page.locator('#first-name ');
      
        this.lastNameInput = page.locator('#last-name');    
        this.postalCodeInput = page.locator('#postal-code');    
        this.continueButton = page.getByRole("button" , {name :"continue"});
        this.finishButton = page.locator('#finish');    
        this.confirmMessage = page.locator(".complete-header");
}

async checkout(firstName , lastName , postalCode){
    await  this.checkoutButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
    await this.finishButton.click();
    await expect(this.confirmMessage).toHaveText("Thank you for your order!");
}
}