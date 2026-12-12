
import { APIHelper } from 'src/api/APIHelper.js';
import { test, expect } from '../../src/fixtures/APIfixtures.js';

const TOKEN = process.env.API_TOKEN;

let AUTH_TOKEN = { 'Authorization': `Bearer ${TOKEN}` };
let userid: number;

test.describe.serial("End to end API test execution from GORest API", () => {



    test('Get all users from GoRest-API', async ({ apiHelper }) => {
        let response = await apiHelper.getRequest("/public/v2/users/", AUTH_TOKEN);
        console.log(await response.responseBody);
        expect(response.statuscode).toBe(200);
        expect(response.responseBody.length).toBeGreaterThan(0);
    })

    test('create new user from GoRest-API', async ({ apiHelper }) => {
        let bodyData =
        {
            "name": "santa",
            "email": `santa${Date.now()}@example.com`,
            "gender": "male",
            "status": "active"
        }
        let response = await apiHelper.postRequest("/public/v2/users/", bodyData, AUTH_TOKEN);
        console.log(await response.responsebody);
        expect(response.statuscode).toBe(201);
        expect(response.responsebody.name).toBe(bodyData.name);
        expect(response.responsebody.email).toBe(bodyData.email);
        expect(response.responsebody.gender).toBe(bodyData.gender);

        userid = response.responsebody.id;
        console.log(userid);

    })


    test('update already craeted userfrom GoRest-API', async ({ apiHelper }) => {
        let bodyData =
        {
            "name": "SS",
            "email": `santa${Date.now()}@example.com`,
            "gender": "male",
            "status": "active"
        }
        let response = await apiHelper.updateRequest(`/public/v2/users/${userid}`, bodyData, AUTH_TOKEN);
        console.log(await response.responsebody);
        expect.soft(response.statuscode).toBe(200);
        expect.soft(response.responsebody.name).toBe(bodyData.name);
        expect.soft(response.responsebody.email).toBe(bodyData.email);
        expect.soft(response.responsebody.gender).toBe(bodyData.gender);



    })


    test('Delete existing user from GoRest-API', async ({ apiHelper }) => {
        let response = await apiHelper.deleteRequest(`/public/v2/users/${userid}`, AUTH_TOKEN);
        expect(response.statuscode).toBe(204);
    expect(response.statusmessage).toBe("No Content");
    })

    test('Fetch already Delete  user from GoRest-API', async ({ apiHelper }) => {
        let response = await apiHelper.getRequest(`/public/v2/users/${userid}`, AUTH_TOKEN);
        console.log(response.responseBody);
        expect(response.statuscode).toBe(404);

    })

})