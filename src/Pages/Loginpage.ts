
import {Page,Locator} from "@playwright/test";
import { Basepage } from "./Basepage.js";


export class Loginpage extends Basepage
{
    private readonly emailid:Locator
    private readonly password:Locator
    private readonly forgotpwd:Locator
    private readonly loginbtn:Locator
    private readonly logo:Locator
    private readonly sidepanel:Locator
    private readonly registerlink:Locator
    private readonly pageerror:Locator

    constructor(page:Page)
    {
        //referring th epage from base page
        super(page);
        this.emailid=page.locator("#input-email");
        this.password=page.locator("#input-password");
        this.forgotpwd=page.getByText("Forgotten Password").first();
        this.loginbtn=page.locator("(//button[@type='submit'])[2]");
        this.logo=page.getByTitle("NLTECH Trainings Hub");
        this.sidepanel=page.locator("//div[@class='list-group mb-3']/a");
        this.registerlink=page.locator("(//a[text()='Register'])[2]");
        this.pageerror=page.locator((".alert.alert-danger.alert-dismissible"));
    }

    //public action methods

    async goToLoginPage()
    {
        await this.page.goto("/en-gb?route=account/login");
    }

    async getLoginPagetitle():Promise<string>
    {
        return await this.page.title();
    }

    async forgottenPwdLinkAvailaibility():Promise<boolean>
    {
        return await this.forgotpwd.isVisible();
    }

    async doLogin(username:string,password:string)
    {
        await this.emailid.fill(username);
        await this.password.fill(password);
        await this.loginbtn.click();

        await this.page.waitForTimeout(2000);
    }

    async sidepanellist():Promise<string[]>
    {
        let sidepanelinfo:string[]=await this.sidepanel.allInnerTexts();
        return sidepanelinfo;
    }

    async registerlinkavailability()
    {
        return await this.registerlink.isVisible();

    }

    async clickRegisterLink()
    {
        await this.registerlink.click();
    }

    async getpageErrorMesg():Promise<string>
    {
        return await this.pageerror.innerText();
    }

}