/*
Javascript Operators
============================
1. Arithmatic Operators: + - * / %
2. Unary Operators (perform operations on one operand): ++ --
3. Relational Operators
-------------------------------
> >= < <= !=
equality based operator
-------------------------------
== (loose equality) vs === (strict equality)
4. Ternary Operator - condition? true:false
5. Logical Operator
----------------------
&& (AND) - || (OR) - ! (NOT)
*/

console.log("=====Arithmatic Operators=====");

let num1 = 100, num2 = 5;
//declare/initialize variables of same type on same line with comma

console.log(num1+num2); //105
console.log("Addition is: " + num1 + num2); //Addition is 100 5
//concatenate instead of addition

console.log("Addition is: " + (num1 + num2)); //Addition is 105
console.log("Subtraction is: " + (num1 - num2)); //
console.log("Multiplication is: " + (num1 % num2)); //
console.log("Division is: " + (num1 / num2)); //
console.log("Modulus is: " + (num1 % num2)); //

console.log("-------Interview Questions-----");

console.log(90 / 0); //Dividing by 0 in JS will be INFINITY
console.log(-180 / 0); //Negative Infinity
console.log("Hi" / 0); //NaN - not a number
console.log("Hi" * 100); //NaN - not a number
console.log(undefined + 100); //NaN - not a number
console.log(0 / 100); //0
console.log(null / 100); //0
console.log(0 / 0); //NaN - not a number
console.log(89.77/0); //Infinity

console.log("---------------"); 
//numeric representation of null = 0
console.log(Number(null)); //0
//numeric representation of true = 1
console.log(Number(true)); //1
//numeric representation of false = 0
console.log(Number(false)); //0

console.log(Number(undefined)); //NaN
console.log(Number("Hi")); //Nan - string is not a number

//"" empty string is false value
let aa = "";
console.log(Boolean(aa)); //false
console.log(Number(aa)); //0

let bb = " ";
console.log(Boolean(bb)); //true
console.log(Number(bb)); //Nan