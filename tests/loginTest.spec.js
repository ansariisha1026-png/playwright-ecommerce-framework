import{test , expect} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';
import data from '../test-data/userData.json';

let loginPage;

test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.goto();
})

test("Login Test" , async ({page})=>{
    await loginPage.login(
       data.data.username  , 
       data.data.password);
       await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})
