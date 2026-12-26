//To Provide Test Data & objects / elements related to whole application
import {Page} from '@playwright/test';
export class global{
    constructor(public page:Page){};

    //test data
    public url:      string = "https://ctcorphyd.com/SureshIT/login.php";
    public username: string = "admin";
    public password: string = "admin";
    public emp_Fname: string= "Praveen";
    public emp_Lname: string= "Kumar";

    //objects
    public txtbox_username:string = "//input[@name='txtUserName']";
    public txtbox_password:string = "//input[@name='txtPassword']";
    public loginbtn:string = "//input[@name='Submit']";
    public logoutbtn:string = "//a[text()='Logout']";
    public iframe:string="//iframe[@name='rightMenu']";
    public addbtn:string="//input[@value='Add']";
    public emp_firstname:string="//input[@name='txtEmpFirstName']";
    public emp_lastname:string="//input[@name='txtEmpLastName']";
    public save:string="//input[@value='Save']";
}