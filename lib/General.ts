//To provide all re-usable functions and methods related to whole application
import { global } from "./Global";
export class general extends global{
    //functions/methods

    async openApplication(){
        await this.page.goto(this.url);
        console.log("application opened");
    }
    async login(){
        await this.page.locator(this.txtbox_username).fill(this.username);
        await this.page.locator(this.txtbox_password).fill(this.password);
        await this.page.locator(this.loginbtn).click();
        console.log("login completed");
    }
    async addemp(){
        const frame = this.page.frameLocator(this.iframe);
        await frame.locator(this.addbtn).click();
        await frame.locator(this.emp_firstname).fill(this.emp_Fname);
        await frame.locator(this.emp_lastname).fill(this.emp_Lname);
        await frame.locator(this.save).click();
    }
    async logout(){
        await this.page.locator(this.logoutbtn).click();
                console.log("logout completed");

    }
}