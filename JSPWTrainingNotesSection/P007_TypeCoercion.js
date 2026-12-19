/*
Type Casting
====================
- One type of data is converted into another type
- Applicable for string, number, and boolean data types

1. Implicit Casting
====================
- automatic conversion which is processed by JS Engine
- also known as Type Coercion

2. Explicit Casting
====================
- Manually converting data from one type to another type
- Number() constructor
- String() constructor
- Boolean() constructor

Rule
==================
For type conversion, data type must be compatible

Boolean Conversion
====================
Truthy vs Falsy values

*/

console.log("---------String Conversion---------");
/*
number/boolean ====> string

When an expression combines string,number,boolean values with plus(+) operator,
then number and boolean values will automatically convert into string values
and string concatinates those values

*/

//Implicit
let e1 = "Hello" + 100 + true; //100 and true both coerced into string
console.log(e1); //Hello100true
console.log(typeof e1); //String
let ee1 = "200" + 100 + true;
console.log(ee1); //200100true
console.log(typeof ee1); //String

let e2 = 100 + 50 + true + "90"; //100 + 50 + true(1) = 151, then coerced into string
console.log(e2); //15190 ==> left to right, true = 1
console.log(typeof e2); //String

console.log(50+true); //51, (number)
console.log("50"+true); //50true, (string type)

let e3 = 100 + false + "50" + true; 
console.log(e3); //10050true
console.log(typeof e3); //String

console.log("Hello" + 90 + true); //Hello90true

console.log("-------Number Conversion-------");
/*
string/boolean ====> number

When an expression combines string,number,boolean values with arithmetic operator other than + (- * / %),
then string if it is compatible, and boolean values will automatically convert into number values
*/

let x = "Hello" - 100;
console.log(x); //NaN
//typeof NaN = number
console.log(typeof x); //Number

let y = "200" - 100 + true; //"200" coerced into number 200-100=100, plus true(1)=101
console.log(y); //101
console.log(typeof y); //number

let z = 100 - "50" / true; //100-50 = 50, 50 / true(1) = 50
console.log(z); //50
console.log(typeof z);//number

console.log(90-"30"+true); //61
console.log(100-false); //100 - false(0) = 100

let e4 = true * "100" - "50" * 3;
console.log(e4); //-50
console.log(typeof e4); //number

console.log("---------Explicit Conversion---------");
let s1 = "1234"; 
console.log(s1); //1234
console.log(typeof s1); //string
console.log(s1+100); //1234100 - concatenation
//string --> number
let stringToNumberData = Number(s1);

console.log(stringToNumberData); //1234
console.log(typeof stringToNumberData); //number
console.log(stringToNumberData+100); //1334

//can only do compatible data type conversion
console.log(Number("Hello")); //Nan
console.log(Number("true")); //1

console.log(Number(s1)+100); //1234 + 100 = 1334

console.log("-----String constructor---------");
let n1 = 897;
console.log(n1); //897
console.log(typeof n1); //number

//Explicit conversion
//number ---> string: String()
let sd = String(n1);
console.log(sd); //897
console.log(typeof sd); //string

/*
Validate amount is less than 10000

*/
//Split method allows partition of string, using Regular Expression (RegExp)
//returns string[] array

let bill = "Total amount is 6000";

//extract 6000 ====> "6000"
let arr = bill.split(" "); //string array - split method
let data = arr[3]; // "6000"
console.log(data); // "6000"
console.log(typeof data); //string

//convert "6000" ====> 6000
let amount = Number(data); //6000
console.log(typeof amount); //number

//validate amount
if(amount < 10000)
{
    console.log("Valid amount...Test pass!")
}else
{
    console.log("Invalid amount...Test fail!");
}

console.log("------Boolean Conversion------");
/*
Truthy values
=================
- Any true value in boolean context is called truthy
- For ex: non-zero number, non-empty string

Falsy Values
=================
- Any false value in boolean context is called falsy
- 5 falsy values:
Example: 0, "", NaN, null, undefined
*/

console.log(Boolean(-90)); //true, non-zero number
console.log(Boolean("Jay")); //true
console.log(Boolean(10)); //true
console.log(Boolean(78.66)); //true
console.log(Boolean("J")); //true
console.log(Boolean(" ")); //true, non-empty string

console.log("-----------");

console.log(Boolean("")); //false
console.log(Boolean(0)); //false
console.log(Boolean(null)); //false
console.log(Boolean(NaN)); //false
console.log(Boolean(undefined)); //false