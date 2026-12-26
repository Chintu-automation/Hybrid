//Actual Automation Test Scripts
import {test} from "@playwright/test";
import {general} from "../lib/General";

test.describe("regression suite",()=>{
test("login logout @smoke",async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.logout();
});

test("add employee @regression",async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.addemp();
    await obj.logout();
});
})
