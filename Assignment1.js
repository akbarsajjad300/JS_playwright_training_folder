/*
1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.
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