import { ProductInfoPage } from 'src/Pages/ProductInfoPage.js';
import {test,expect} from '../src/fixtures/pagefixtures.js';
import { Homepage } from 'src/Pages/Homepage.js';
import { searchResultsPage } from 'src/Pages/searchResultsPage.js';


test.beforeEach(async({loginPage})=>
{
    test.setTimeout(60000);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
  
})

test('verify images count on prodcut info page',async({homePage,searchresultsPage,productInfoPage})=>
{
await homePage.doSearch("MacBook");
await searchresultsPage.selectAndClickProduct("MacBook Air");

let imagecount=await productInfoPage.getProductImages();
console.log(imagecount);
expect(imagecount).toBeGreaterThan(0);

}
)

test('verify product complete information details',async({homePage,searchresultsPage,productInfoPage})=>
{
    await homePage.doSearch("MacBook");
await searchresultsPage.selectAndClickProduct("MacBook Air");

let productinfo=await productInfoPage.getCompleteProductDetails();
console.log("Complete product details are:"+ productinfo);
expect.soft(productinfo.get("Brand")).toBe("Apple");
expect.soft(productinfo.get("Product Code")).toBe("Product 17");
expect.soft(productinfo.get("Reward Points")).toBe("700");
expect.soft(productinfo.get("Availability")).toBe("In Stock");
expect.soft(productinfo.get("Product price")).toBe("$1,202.00");
})

test('Verify user able to add the quantity and added to the cart',async({homePage,searchresultsPage,productInfoPage})=>
{
    await homePage.doSearch("MacBook");
await searchresultsPage.selectAndClickProduct("MacBook Air");

await productInfoPage.getProductQTY(2);
let successmsg=await productInfoPage.addProductToCart();
expect(successmsg).toContain(" Success: You have added ")

})

