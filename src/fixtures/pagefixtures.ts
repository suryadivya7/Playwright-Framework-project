import{test as baseTest} from '@playwright/test';

import {Loginpage} from '../Pages/Loginpage.js';
import {Homepage} from '../Pages/Homepage.js';
import {searchResultsPage} from '../Pages/searchResultsPage.js';
import {ProductInfoPage} from '../Pages/ProductInfoPage.js';
import {ShoppingCartPage} from '../Pages/ShoppingCartPage.js';

//we are creating oject for each page that we ar goign to work upon here

//types of page fixtures-custome creation

type pageFixtures={

loginPage:Loginpage;
homePage:Homepage;
searchresultsPage:searchResultsPage;
productInfoPage:ProductInfoPage;
shoppingCartPage:ShoppingCartPage;

}

export let test=baseTest.extend<pageFixtures>(
{
    loginPage:async({page},use)=>
    {
        let loginpage=new Loginpage(page);
        await use(loginpage);

    },

    homePage:async({page},use)=>
    {
        let homepage=new Homepage(page);
        await use(homepage);
    },

    searchresultsPage:async({page},use)=>
    {
         let searchresultsPage=new searchResultsPage(page);
        await use(searchresultsPage);
    },
    productInfoPage:async({page},use)=>
    {
        let productInfoPage=new ProductInfoPage(page);
        await use(productInfoPage);

    },
    shoppingCartPage:async({page},use)=>
    {
        let shoppingCartPage=new ShoppingCartPage(page);
        await use(shoppingCartPage);

    },
})

export {expect} from '@playwright/test';


