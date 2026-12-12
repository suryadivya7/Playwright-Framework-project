import { searchResultsPage } from 'src/Pages/searchResultsPage.js';
import {test,expect} from '../src/fixtures/pagefixtures.js';

test.beforeEach(async({loginPage})=>
{
    test.setTimeout(40000);
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
  

})



test('verify the search results header',async({homePage,searchresultsPage})=>
{
    await homePage.doSearch("macbook");
       
    let sHeader:string=await searchresultsPage.getSearchResultPageHeader();
    expect(sHeader).toBe("Search - macbook"); 
})


test('verify search results count', async({homePage,searchresultsPage})=>
{
 await homePage.doSearch("macbook");
 let scount=await searchresultsPage.gerSearchResultsCount();
 expect(scount).toBeGreaterThan(0);

})

test('verify click product and landing me to on product info page',async({homePage,searchresultsPage,page})=>
{
    await homePage.doSearch("macbook");
    await searchresultsPage.selectAndClickProduct("MacBook Air");
    expect(page).toHaveTitle("MacBook Air");
}
)