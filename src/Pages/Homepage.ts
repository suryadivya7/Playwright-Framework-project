import {Page,Locator} from "@playwright/test";
import { Basepage } from "./Basepage.js";


export class Homepage extends Basepage{
    private readonly headers:Locator
    private readonly logoutlink:Locator
    private readonly searchBar:Locator
    private readonly searchIcon:Locator

    constructor(page:Page)
    {
        super(page);
        this.headers=page.locator("//h2");
        this.logoutlink=page.locator("(//a[contains(text(),'Logout')])[2]");
        this.searchBar=page.locator("//input[@class='form-control form-control-lg']");
        this.searchIcon=page.locator("//button[@class='btn btn-light btn-lg']");
    }

    async getHomepageTitle(): Promise<string>
    {
        return await this.page.title();
    }

    async getHomepageHeaders():Promise<string[]>
    {
        let headerslist:string[]= await this.headers.allInnerTexts();
        return headerslist;
    }

    async logoutlinkavailable():Promise<boolean>

    {
        return await this.logoutlink.isVisible();
    }

    async doSearch(searchtext:string)
    {
        await this.searchBar.fill(searchtext);
        await this.searchIcon.click();
        
    }



}