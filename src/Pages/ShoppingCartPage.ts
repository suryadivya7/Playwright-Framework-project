import {Page,Locator} from "@playwright/test";
import { Basepage } from "./Basepage.js";

export class ShoppingCartPage extends Basepage
{
    private readonly shoppingcartheader:Locator
    private readonly outputCartTableColumns:Locator
    //private readonly outputCartTable:Locator
    private readonly QTYCloseBTN:Locator
    private readonly emptyCartMSG:Locator
    private readonly producttotalamount:Locator
    private readonly productunitprice:Locator

    constructor(page:Page)
    {
        super(page)
        this.shoppingcartheader=page.locator("//h1");
        this.outputCartTableColumns=page.locator(".table-responsive>table thead>tr th");
        this.QTYCloseBTN=page.locator("a.btn-danger");
        this.emptyCartMSG=page.locator("#content p").filter({hasText:"Your shopping cart is empty!"});
        this.producttotalamount=page.locator("(//tr[.//a[contains(text(),'MacBook Air')]]/td[@class='text-end'])[4]");
        this.productunitprice=page.locator("(//tr[.//a[contains(text(),'MacBook Air')]]/td[@class='text-end'])[3]");
    }


    async getshoppingCartHeader():Promise<string>
    {
        return await this.shoppingcartheader.innerText();
    }

    async getoutputCartTableColumnsheadings():Promise<string[]>
    {
        return await this.outputCartTableColumns.allInnerTexts();
    }

    async clickQTYCloseBTN()
    {
        await this.QTYCloseBTN.click();
    }

    async getemptyCartMSG():Promise<string>
    {
        return await this.emptyCartMSG.innerText();
    }
    async getproducttotalamount()
    {
        let unitprice=await this.productunitprice.innerText();

        let total= await this.producttotalamount.innerText();

        return{ unitprice,total};

    }

}