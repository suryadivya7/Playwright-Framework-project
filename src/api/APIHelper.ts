import { APIRequestContext } from "@playwright/test";

export class APIHelper {
    private readonly request: APIRequestContext;
    private readonly baseUrl: string;

    constructor(request: APIRequestContext, baseUrl: string) {
        this.request = request;
        this.baseUrl = baseUrl;
    }
    async getRequest(endpoint: string, requestHeaders?: Record<string, string>) {
        let response = await this.request.get(`${this.baseUrl}${endpoint}`, { headers: requestHeaders })
        return {
            statuscode: response.status(),
            responseBody: await response.json()
        }
    }
    async postRequest(endpoint: string, bodyData: Object, requestHeaders?: Record<string, string>) {
        let response = await this.request.post(`${this.baseUrl}${endpoint}`, { headers: requestHeaders, data: bodyData })
        return {
            statuscode: response.status(),
            responsebody: await response.json()
        }
    }
    async updateRequest(endpoint: string, bodyData: Object, requestHeaders?: Record<string, string>) {
        let response = await this.request.put(`${this.baseUrl}${endpoint}`, { headers: requestHeaders, data: bodyData })
        return {
            statuscode: response.status(),
            responsebody: await response.json()
        }
    }
    async deleteRequest(endpoint: string, requestHeaders?: Record<string, string>) {
        let response = await this.request.delete(`${this.baseUrl}${endpoint}`, { headers: requestHeaders })
        return {
            statuscode: response.status(),
            statusmessage: response.statusText()
        }
    }


}