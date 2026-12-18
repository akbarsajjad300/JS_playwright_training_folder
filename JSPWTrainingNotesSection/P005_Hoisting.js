/*
Hoisting
===================
- Javascript behavior where declarations are always processed before code execution
- Javascript processes declaration during creation phase, before executing code line by line 
- var type variable and function declarations are fully hoisted
- let and const type variables and function expressions (anonymous & arrow) are also hoisted, but they are never
initialized during creation phase, they remain inside TDZ
therefore, if you call them before initializing, will get Reference Error.
- both functions & variables declarations are processed before any code is executed
*/

console.log(x); //undefined. because var is fully hoisted
var x = 100; 
console.log(x); //100
console.log("-------------");

console.log(y); //Reference error, in TDZ. let & const both 
let y = 200;
console.log(y); //200 - can only call after initialization

console.log(pi); //Reference error, can't access pi variable until initialized
const pi = 3.14; 

console.log("-------------");
//Function declaration is fully hoisted
//But function expressions are not fully hoisted

function testRegister()
{
    console.log("Test register feature...");
}

//Anonymous Function
let testLogin = function()
{
    console.log("Test login feature...");
}

//Arrow Function
let testSearch = () => 
{
    console.log("Test search feature...");
}

//calling functions - don't call before initialization
testRegister();
testLogin();
testSearch();