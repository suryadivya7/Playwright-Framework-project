import { test, expect } from '@playwright/test';
import { request } from 'http';

let AUTH_TOKEN = { 'Authorization': 'Bearer gorest_1X21lcDTVqlJfHahjxueSVdtuccZznJuZYrPgUQdAXW1ULGRY' };


test('fetch all user data from GoRest API', async ({ request }) => {
    let response = await request.get("https://gorest.co.in//public/v2/users", { headers: AUTH_TOKEN });
    let getresponsebody = await response.json();
    console.log("The get call response is : ");
    console.log(getresponsebody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());
})

test('fetch single user data form GoRest', async ({ request }) => {
    let response = await request.get("https://gorest.co.in/public/v2/users/8729083", { headers: AUTH_TOKEN });

    let singleuserresbody = await response.json();
    console.log(singleuserresbody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})


test('create new user to GoRest', async ({ request }) => {
    let userdata =
    {
        "name": "suryadivya",
        "email": "suryadivya@example.com",
        "gender": "female",
        "status": "active"
    }
    let response = await request.post("https://gorest.co.in/public/v2/users",
        { headers: AUTH_TOKEN, data: userdata });


    let postresbody = await response.json();
    console.log(postresbody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})

test('create new user data with random email id', async ({ request }) => {
    let userdata =
    {
        "name": "suryadivya",
        "email": `suryadivya${Date.now()}@example.com`,
        "gender": "female",
        "status": "active"
    }
    let response = await request.post("https://gorest.co.in/public/v2/users",
        { headers: AUTH_TOKEN, data: userdata });


    let postresbody = await response.json();
    console.log(postresbody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})

test('update already created user from GoRest', async ({ request }) => {
    let userdata =
    {
        "name": "suryadivya P",
        "email": `suryadivya${Date.now()}@example.com`,
        "gender": "male",
        "status": "inactive"
    }
    let response = await request.put("https://gorest.co.in/public/v2/users/8729085",
        { headers: AUTH_TOKEN, data: userdata });


    let updateresbody = await response.json();
    console.log(updateresbody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})


test('update partial data of already  created user from GoRest', async ({ request }) => {
    let userdata =
    {
        "name": "Johshika",
        "email": `suryadivya${Date.now()}@example.com`,
        "gender": "male",
        "status": "inactive"
    }
    let response = await request.patch("https://gorest.co.in/public/v2/users/8729085",
        { headers: AUTH_TOKEN, data: userdata });


    let updateresbody = await response.json();
    console.log(updateresbody);
    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})

test('Delete exisitng user from GoRest', async ({ request }) => {

    let response = await request.delete("https://gorest.co.in/public/v2/users/8729085",
        { headers: AUTH_TOKEN });



    console.log("Status code is: " + response.status());
    console.log("Status message is :" + response.statusText());

})