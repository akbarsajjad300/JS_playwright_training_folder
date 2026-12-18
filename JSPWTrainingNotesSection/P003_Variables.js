/*
Variables
=======================
Variable is name of storage location where we can store data

In JS there are 3 ways to declare variables
==========================
var (older/not recommended) let (Mutable) const (Immutable)

var
=============
- Scope: Global + functional
- Var redeclaration and reassignment allowed
- var is fully hoisted

Modern Syntax: let & const

let
===================
- Scope: Global + Block
- For mutable (changeable) data, use let
- Redeclaration is not allowed, but reassignment is allowed
- let is hoisted, but let variable is declared in TDZ (Temporal Dead Zone),
so if it is called before declaration, it will throw reference error

const
===================
- Scope: Global + Block
- For Immutable (not changing) data, use const
- Redeclaration & reassignment is NOT allowed
- const is hoisted, but const variable is declared in TDZ (Temporal Dead Zone),
so if it is called before declaration, it will throw reference error

Syntax:
============================
keyword variableName = value;
Example:
let id = 101;
const fname = "Jay";

there are no access modifiers in JS (but present in TS)

Scope:
========================
1. Global Scope:
Variable declared inside JS file and outside any block or function is called 
Global scope variable, which we can access anywhere in file

2. Functional / Local Scope:
Variable declared inside any function can be accessed within that function only
- var

3. Block Scope:
- Anything which is enclosed within curly brackets {} is block scope
- variable declared inside block can be accessed within that block only
- let and const
*/
console.log("--------Redeclaration & reassignment---------");

//Var is allowed in both redeclaration and reassignment
var id = 101;
var id = 201;
console.log(id); // 201
var id = "Jay";
console.log(id); // Jay

//reassignment
id = 301;
console.log(id); // 301

id = "iPhone";
console.log(id); // iPhone
console.log("--------------");

// let: redeclaration not allowed, reassignment IS allowed

let toolName = "Playwright";
//cannot redeclare block-scoped variable "toolName"
//let toolName = "Selenium";

//reassignment IS allowed with let (without redeclaring)
toolName = "Selenium"; //Selenium
console.log(toolName);
toolName = "Playwright"; //Playwright
console.log(toolName);

console.log("----------------");
//const : Redeclaration & reassignment both are NOT allowed

const vendorName = "Microsoft";
// Cannot redeclare block-scoped variable 'vendorName'.
//const vendorName = "HP";
//vendorName = "HP"; 
//TypeError: Assignment to constant variable; reassignment not allowed
console.log(vendorName);
console.log("-------------------");

/*
Scope:
================
var: Global + functional
let & const: Global + Block
*/
console.log("-----Global Scope-----");

var fname = "Himali";
let emailID = "himali@gmail.com";
const location = "US";

console.log("First name is: ", fname);
console.log("Email ID is: " + emailID);
console.log("Location is: " + location);

console.log("-----Calling Global Scope data inside functions------");

function show()
{
    console.log("First name is: ", fname);
    console.log("Email ID is: " + emailID);
    console.log("Location is: " + location);
}

//call
show();

console.log("-----Functional Scope-----");

function showInfo()
{
    var browserName = "Chrome";
    let broswerVersion = 159.56;
    const vName1 = "Google";
    console.log("Broswer name is: " + browserName);
    console.log("Broswer version is: " + browserVersion);
    console.log("Vendor name is: " + vName);
}

console.log("--------------");

var x=10; //Global
if(true)
{
    var x = 20; //Block scope is N/A for var, value redeclared
}
console.log(x); // x = 20
console.log("-------------");

let y = 10; //Global scope
if(true)
{
    let y = 20; //block scope - y = 20
    //let is applicable to block scope, so its separate y variable
}
console.log(y); //y = 10
console.log("-------------");

const t = 10; //Global
if(true)
{
    const t = 20; //Block scope
    console.log(t); // inside y = 20
}
console.log(t); //outside y = 10

console.log("--------------");

var a = 10; //global 10
function test1()
{
    var a = 20; //functional scope
    console.log(a); //a = 20
    if(true)
    {
        var a = 30; //block scope not applicable for var
        console.log(a); //30
    }
    console.log(a); //30
}
//20 30 30
test1();

console.log(a); //10
console.log("-----------");

let b = 10; //let is global + block only
console.log(b); //b is 10 - global scope

function test2()
{
    let b = 20;
    console.log(b); //different scope b = 20
    if(true)
    {
        let b = 30;
        console.log(b); //30
    }
    console.log(b); //20
}
test2();
//10 20 30 20 10(below)
console.log(b); //10