import {Page,Locator} from "@playwright/test";
import { Basepage } from "./Basepage.js";


export class searchResultsPage extends Basepage{

    private readonly searchPageHeader:Locator
    private readonly searchResultsCount:Locator

   
    constructor(page:Page)
    {
        super(page);
        this.searchPageHeader=page.locator("//h1");
        this.searchResultsCount=page.locator(".product-thumb img");
    }

    async getSearchResultPageHeader():Promise<string>
    {
        return await this.searchPageHeader.innerText();
    }

    async gerSearchResultsCount():Promise<number>
    {
        return await this.searchResultsCount.count();
    }

    async selectAndClickProduct(productName:string):Promise<void>
    {
        let productLocator:Locator=this.page.getByRole('link',{name:productName,exact:true}).first();
        console.log(`User clicked one product: ${productName}`);
        await productLocator.click();
    }


}