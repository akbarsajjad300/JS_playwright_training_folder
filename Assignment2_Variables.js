console.log("Variables Assignment - Akbar Sajjad");
console.log("===============================");
/*
==========================================
Assignments On Variables
============================
Submission Guidelines
Write code for all questions.
Execute each program in VS Code or Node.js.
Write the expected output before executing the program.
Explain the reason behind every output.
Submit your assignment with JavaScript code and explanations.

Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.

Q1.
var a = 10;
var a = 20;
console.log(a); //a=20, no errors, var allows reassignment

Q2.
let a = 10;
a = 20;
console.log(a); //a=20, no errors, var allows reassignment


Q3.
const a = 10;
a = 20;
console.log(a);

Q4.
console.log(a);
var a = 100;


Q5.
console.log(a);
let a = 100;


Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);


Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);


Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);


Part 2: Understand Variable Scope

Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
Identify which variables are:
- Global scope variables.
- Function scope variables.
- Block scope variables.

Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);
Explain variable shadowing.

Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();
Identify which statements execute successfully and which produce errors.

Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();

Part 3: Find the Error

Q13.Identify and correct the error.

javascript
let a = 10;
let a = 20;

console.log(a);


Q14. Identify and correct the error.

javascript
const name;
name = "Priyanka";

console.log(name);


Q15. Identify and correct the error.

javascript
{
    const age = 30;
}

console.log(age);


Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();

===========================================
*/

console.log("Datatype Assignment - Akbar Sajjad");
console.log("===============================");
console.log(`1. Identify the datatype
============================`);
let x = 25;
console.log(x, typeof x);
let lang = "Javascript";
console.log(lang, typeof lang);
let isPresent = true;
console.log(isPresent, typeof isPresent);
let address;
console.log(address, typeof address);
let phone = null;
console.log(phone, typeof phone);
let dec = 123.45;
console.log(dec, typeof dec);
let bigNum = 12345678901234567890n;
console.log(bigNum, typeof bigNum);
let sym1 = Symbol("id");
console.log(sym1, typeof sym1);

/*
2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables
*/
console.log("===============================");
console.log(`2. Create Variables of Different Datatypes
============================`);
let name1 = "Bob";
let ilength = 35;
let isStudent = true;
let m1;
let m2 = null;
let bigNumb = 7435089473058938947987879892n;
let badge = Symbol('ID1');
let desk = {
    length: 15,
    width: 10,
    height: 5
};

console.log(name1);
console.log(ilength);
console.log(isStudent);
console.log(m1);
console.log(m2);
console.log(bigNumb);
console.log(badge);
console.log(desk);

console.log("===============================");
console.log(`3. Predict the Output
============================`);

//Without running the code, predict the output:
console.log(typeof 100);        //number
console.log(typeof "100");      //string
console.log(typeof true);       //boolean
console.log(typeof undefined);  //undefined
console.log(typeof null);       //object
console.log(typeof 100n);       //bigint

/*
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.
*/
console.log("===============================");
console.log(`4. Student Information
============================`);
let sName = "Max";
let sAge = 18;
let sPercent = 87.35;
let isDone = true;
let sGrade = "B";
console.log("Student name: "+sName);
console.log("Student age: "+sAge);
console.log("Final marks: " + sPercent + "%");
console.log("Completed course: " + isDone);
console.log("Student grade: " + sGrade);
console.log("===============================");

/*
5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
*/
console.log(`5. Create two variables
============================`);
let userName;
let userEmail = null;
console.log(userName, typeof userName);
console.log(userEmail, typeof userEmail);

/*Then answer:
1. What is the difference between undefined and null?
    // Undefined is when a variable is declared but not initialized
    // null is when a variable is set to null - represents either intentional setting to null or if exact value is not known.
2. What does typeof userName return?
    // Undefined
3. What does typeof userEmail return?
    // Object
4. Why is typeof null considered unusual in JavaScript?
    // null is a primitive datatype, but due to widespread industry implementation in the past as an object, 
    // it returns (typeof null) as object. 
    // It is a legacy/known bug in Javascript that has been left unfixed.
*/