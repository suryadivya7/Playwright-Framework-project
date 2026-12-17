// import {test,expect} from '@playwright/test';
// import {Homepage} from '../src/Pages/Homepage.js';
// import {Loginpage} from '../src/Pages/Loginpage.js';

import { Loginpage } from 'src/Pages/Loginpage.js';
import {test,expect} from '../src/fixtures/pagefixtures.js';
import { Homepage } from 'src/Pages/Homepage.js';

// let lp:Loginpage;
// let hp:Homepage;

test.beforeEach(async({loginPage})=>
{
   // let lp=new Loginpage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);

     //hp=new Homepage(page);

}
)

test("Home page titletest",async({homePage})=>
{
    let homepahetitle:string=await homePage.getHomepageTitle();
    expect(homepahetitle).toBe("My Account");
})

test("logout link visibility",async({homePage})=>
{
    let isavailable=await homePage.logoutlinkavailable();
    expect(isavailable).toBeTruthy();

})

test("Homepage headers check @sanity",async({homePage})=>
{
    let headers=await homePage.getHomepageHeaders();
    expect.soft(headers).toHaveLength(3);
expect.soft(headers).toEqual(["My Orders","My Affiliate Account","Newsletter"]);
        
})

test("Do search with products", async({homePage})=>
{
     
})