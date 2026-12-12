import { ProductInfoPage } from 'src/Pages/ProductInfoPage.js';
import { test, expect } from '../src/fixtures/pagefixtures.js';
import { Homepage } from 'src/Pages/Homepage.js';
import { searchResultsPage } from 'src/Pages/searchResultsPage.js';

test.beforeEach(async ({ loginPage }) => {
    test.setTimeout(60000);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USER_NAME!, process.env.PASSWORD!);

})

test('verify user able to navigate to shoppigncart page', async ({ productInfoPage, shoppingCartPage }) => {
    await productInfoPage.clickshoppingcartlink();
    let scheader = await shoppingCartPage.getshoppingCartHeader();
    expect(scheader).toContain("Shopping Cart");
    console.log("User successfully navigated to shopping cart page");
}
)

test('verify the message if we cancel the added prodcut in the cart', async ({ homePage, searchresultsPage, productInfoPage, shoppingCartPage }) => {
    await homePage.doSearch("macbook");
    await searchresultsPage.selectAndClickProduct("MacBook Air");
    await productInfoPage.getProductQTY(3);
    await productInfoPage.addProductToCart();
    await productInfoPage.clickshoppingcartlink();
    await shoppingCartPage.clickQTYCloseBTN();
    let emptymsg = await shoppingCartPage.getemptyCartMSG();
    console.log(emptymsg);
    expect(emptymsg).toBe("Your shopping cart is empty!");

})



test('verify the total price of the items added in the cart', async ({ homePage, searchresultsPage, productInfoPage, shoppingCartPage }) => {
    await homePage.doSearch("macbook");
    await searchresultsPage.selectAndClickProduct("MacBook Air");
    let qty = await productInfoPage.getProductQTY(3);
    //console.log(qty);
    await productInfoPage.addProductToCart();
    await productInfoPage.clickshoppingcartlink();

    let productprice = await shoppingCartPage.getproducttotalamount();
    console.log("Quantity:", qty);
    console.log("Unit Price:", productprice.unitprice);
    console.log("Total Price:", productprice.total);
    let unitprice = Number(productprice.unitprice.replace(/[$,]/g, "").trim());
    //console.log(unitprice);
    let total= Number(productprice.total.replace(/[$,]/g, "").trim());

    //console.log(totalprice);
    //let total=productprice.totalprice;
    //console.log(total);
    let producttotal = Number(qty) * unitprice;
    console.log(producttotal);
    //expect(producttotal).toBe(total);
}
)