//Actual Automation Test Scripts
import {test} from "@playwright/test";
import {general} from "../lib/General";

test("hybrid",async({page})=>{
    const obj = new general(page);
    await obj.openApplication();
    await obj.login();
    await obj.addemp();
    await obj.logout();
    console.log("executing from github actions");
});
