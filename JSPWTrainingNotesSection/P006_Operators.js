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

console.log("-----Unary Operators-------");
//Operation on one single variable / operand

/*
Increment (++)
===================
1. Pre-Increment ++num: num = num + 1
-----------------------------------------
Value will increment first and then use it
-- a simple rule, both answers will be same

2. Post-Increment num++: num = num + 1
-----------------------------------------
Value will be used first and then increment

Decrement (--)
===================
1. Pre-Decrement --num: num = num - 1
-----------------------------------------
Value will decrement first and then use it
-- a simple rule, both answers will be same

2. Post-Decrement num--: num = num + 1
-----------------------------------------
Value will be used first and then decrement
*/

//Pre-Increment
let x = 100;
console.log(x); //100
console.log(++x); //preincrement, result is 101 b/c increment first

//Post-Increment
let y = 200;
console.log(y); //200
console.log(y++); //postincrement, result is 200 b/c value used first, then increment
console.log(y); //201, now the value is 201

//Pre-Decrement
let u = 300;
console.log(u); //300
console.log(--u); //299 b/c predecrement, decrement first then use

//Post-Decrement
let w = 45;
console.log(w);
console.log(w--); //45 b/c postdecrement, use first then decrement
console.log(w); //NOW its 44

let i = 89;
let j = i++;
console.log(i); //90
console.log(j); //89

let c = 47;
let d = c++;
console.log(c); //48
console.log(d); //47

let p = 70;
let q = ++p;
console.log(p); //71
console.log(q); //71

let e = 648;
let f = ++e
console.log(e); //649
console.log(f); //649

let r = 65;
let s = r--;
console.log(r); //64
console.log(s); //65

let t = 120;
let m = --t;
console.log(t); //119
console.log(m); //119

let k = 20;
let n = k-- + k++;
console.log(k); //20
console.log(n); //39

console.log("------Shorthand Operators-------");
/*
+= -= *= /= (For ex: x+=1 ===> x = x + 1)
*/

let d1 = 10;
console.log(d1); //10
d1 += 30; // d1 = d1 + 30
console.log(d1); //40

let n1 = 50;
console.log(n1); //50
n1-=40; //n1 = n1 - 40
console.log(n1); //10

let r1 = 70;
console.log(r1); //70
r1*=10; //r1 = r1 * 10
console.log(r1); //700

let h1 = 60;
console.log(h1); //60
h1/=10; //h1 = h1 / 10
console.log(h1); //6

console.log("------Relational Operators-------");
/*
< <= > >= !=

Equality
==================
1. Loose equality ==
--------------------------------
-In loose equality, value will be coerced (type will convert & then convert) and then value will 
-For edge cases it will be true

2. Strict equality === (recommended in Automation)
-----------------------------------------------------
Value will be compared without any conversion

Test Data
=====================
d1 = 40, h1 = 6, r1 = 700, n1 = 10, r=64 s=65 p=q=71

*/

//Relational operators return boolean
console.log("Less than < : "+(h1<d1)); //true
console.log("Less than or equal <= : "+(p<=q)); //true
console.log(r1<d1); //false
console.log("Greater than > : "+(r1>r)); //true
console.log("Greater than >= : "+(s>=r)); //true
console.log(d1>=s); //false

console.log("100" == 100); //true, string to number, but b/c loose, string will convert to num
//edge case
console.log(undefined == null); //true
console.log("hello" == 100); //false

//STRICT EQUALITY
console.log("100" === 100); //false - types not equal, string to number
//edge case
console.log(undefined === null); //false

//ALWAYS follow STRICT EQUALITY === in Automation

console.log("Not equals to !== or !=: " + (r!==s)); //true
console.log(p!=q); //false

console.log("-------Logical Operators-------");
/*
Allow comparison of multiple data
c1      c2    |  c1&&c2 (AND)    c1||c2 (OR)    !c1 (NOT)
true    true  |  true            true           false
true    false |  false           true           false
false   true  |  false           true           true
false   false |  false           false          true

Test Data
=====================
d1 = 40, h1 = 6, r1 = 700, n1 = 10, r=64 s=65 p=q=71
*/

console.log("----&&----");

console.log((p===q)&&(r1>r)); //true - both true
console.log((h1<d1)&&(d1>r)); //false - 1 true & 1 false
console.log((p!=q)&&(p===q)); //false - 1 false & 1 true
console.log((r==s)&&(d1>q)); //false - both false

console.log("----||----");

console.log((p===q)||(r1>r)); //true
console.log((h1<d1)||(d1>r)); //true
console.log((p!=q)||(p===q)); //true
console.log((r==s)||(d1>q)); //false - both false

//! (NOT)
console.log("----||----");

console.log(p===q); //true
console.log(!(p===q)); //false

console.log(h1>d1); //false
console.log(!(h1>d1)); //true

console.log("-------Ternary Operator--------");
/*
Ternary Operator is short hand for if statement
Syntax
=================
condition? True:false

Long form syntax:
if (condition)
{
    true
}
else
{
    false
}
*/

let age = 40;

if(age>=18)
{
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
    console.log("Adult");
}else
{
    console.log("Minor");
}

console.log("-----------------");
//Ternary Operator
(age>=18)?console.log("Adult\nValid age"):console.log("Minor");
// escape character \n for multiple lines 

//TERNARY OPERATORS
//VERY IMPORTANT FOR PLAYWRIGHT SCRIPT FOR AUTOMATION