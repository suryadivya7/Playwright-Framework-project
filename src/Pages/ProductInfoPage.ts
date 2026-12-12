import { Page, Locator } from "@playwright/test";
import { Basepage } from "./Basepage.js";


export class ProductInfoPage extends Basepage {
    private readonly productHeader: Locator
    private readonly productMetadata: Locator
    private readonly productPrice: Locator
    private readonly productImages: Locator
    private readonly productQTY:Locator
    private readonly productAddtoCart:Locator
    private readonly productAddtoCartSuccessMSG:Locator
    private readonly shoppingcartbtn:Locator
    private readonly map: Map<string, string>;

    constructor(page: Page) {
        super(page);
        this.productHeader = page.locator("//h1");
        this.productMetadata = page.locator("(//div[@class='col-sm']/ul)[1]/li");
        this.productPrice = page.locator("(//div[@class='col-sm']/ul)[2]//span");
        this.productImages = page.locator(".image.magnific-popup div img");
        this.productQTY=page.locator("#input-quantity");
        this.productAddtoCart=page.locator(".btn.btn-primary.btn-lg.btn-block");
        this.productAddtoCartSuccessMSG=page.locator(".alert.alert-success.alert-dismissible");
        this.shoppingcartbtn=page.getByText("Shopping Cart",{exact: true});
        this.map = new Map<string, string>();

    }

    async getproductHeader(): Promise<string> {
        return await this.productHeader.innerText();
    }

    async getproductMetaData() {
        await this.productMetadata.first().waitFor({ state: 'visible' });

        let metainfo = await this.productMetadata.allInnerTexts();

        for (let user of metainfo) {
            let meta = user.split(":");
            let metakey = meta[0].trim();
            let metavalue = meta[1].trim();
            this.map.set(metakey, metavalue);
        }
    }


    async getProductPrice() {
        let priceinfo = await this.productPrice.innerText();
         this.map.set("Product price", priceinfo);
    }

    async getCompleteProductDetails() {
        await this.getproductMetaData();
        await this.getProductPrice();
        return this.map;
    }
    async getProductImages()
    {
        await this.productImages.first().waitFor({state:'visible'});
        return await this.productImages.count();
    }

    async getProductQTY(QTY: number):Promise<string>
    {
         await this.productQTY.fill(QTY.toString());
         return await this.productQTY.inputValue();

    }

    async addProductToCart():Promise<string>
    {
        await this.productAddtoCart.click();
        return await this.productAddtoCartSuccessMSG.innerText();
    }
     
    async clickshoppingcartlink()
    {
        await this.shoppingcartbtn.click();
    }
}







