//now we are importing page fixtures here instead of test,expect from playwright

//import { Loginpage } from 'src/Pages/Loginpage.js';
import {test,expect} from '../src/fixtures/pagefixtures.js';
import {CsvHelper} from '../src/utils/csvUtils.js';
//import {ExcelHelper} from '../src/utils/excelUtils.js';
import {JsonHelper} from '../src/utils/jsonUtils.js';

// import {test,expect} from '@playwright/test';
// import {Loginpage} from '../src/Pages/Loginpage.js';
// import { beforeEach } from 'node:test';
// import { Homepage } from 'src/Pages/Homepage.js';

// let lp:Loginpage;
// test.beforeEach(async ({page})=>
// {
//     lp= new Loginpage(page);
//    await lp.goToLoginPage();
// })

// //no need to create seperate object here. as we have created in fixtures page
// let lp:Loginpage;
// let hp:Homepage;

test.beforeEach(async({loginPage})=>
{
   //lp=new Loginpage(page);
   await loginPage.goToLoginPage();
   
   //hp=new Homepage(page);
})
test("login page navigation check",async({loginPage})=>
{
   // let lp= new Loginpage(page);
   // await lp.goToLoginPage();

   let title:string=await loginPage.getLoginPagetitle();
   expect(title).toBe("Account Login");
})

test("Forgot password link availability test", async({loginPage})=>
{
   //  let lp= new Loginpage(page);
   // await lp.goToLoginPage();

   let forgotlink:boolean=await loginPage.forgottenPwdLinkAvailaibility();
   expect(forgotlink).toBeTruthy();
})


test("Login functionality check @sanity",async({loginPage,homePage})=>
{
   //  let lp= new Loginpage(page);
   // await lp.goToLoginPage();

   await loginPage.doLogin(process.env.USER_NAME!,process.env.PASSWORD!);
   //let logintitle:string=await lp.getLoginPagetitle();
   //expect(logintitle).toBe("My Account");
   //let hometitle:string=await homePage.getHomepageTitle();
   //expect(hometitle).toBe("My Account");

})

test("home page side panel list check",async({loginPage})=>
{
   //await loginPage.goToLoginPage();

   let lsidepanel:string[]= await loginPage.sidepanellist();
   console.log(lsidepanel);

})

test("Register link availability from side panel",async({loginPage})=>
{

   let reglink:boolean=await loginPage.registerlinkavailability();
   expect(reglink).toBeTruthy();

})

test("Clicking on register link", async({loginPage})=>
{
   
   await loginPage.clickRegisterLink();
   console.log("Register link clicked successfully");
})

//negative testing scenarios:

let testdata=CsvHelper.readCsv("src/testData/loginScenarios.csv");

for(let data of testdata)
{

   test(`negative login from  CSV with  username: ${data.username} and with password: ${data.password}`, async({loginPage})=>
   {
      await loginPage.doLogin(data.username,data.password);
      let errormessage=await loginPage.getpageErrorMesg();
      expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.");



   })

  
}

//Negative scenario using excel
// let testdata2=ExcelHelper.readExcel("src/testData/Data.xlsx");

// for(let data of testdata2)
// {

//    test(`negative login from Excel with username: ${data.username} and with password: ${data.password}`, async({loginPage})=>
//    {
//       await loginPage.doLogin(data.username,data.password);
//       let errormessage=await loginPage.getpageErrorMesg();
//       expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

//    })

  
// }

//negative scenario with json data

let testdata3=JsonHelper.readJson("src/testData/jsonData.json");

for(let data of testdata3)
{

   test(`negative login from json with username: ${data.username} and with password: ${data.password}`, async({loginPage})=>
   {
      await loginPage.doLogin(data.username,data.password);
      let errormessage=await loginPage.getpageErrorMesg();
      expect(errormessage).toBe(" Warning: No match for E-Mail Address and/or Password.");

   })

  
}