/*
Variable
============
- Variable is name of storage location where we can store data
- In JS we use 3 keywords to declare variable

1. var (older JS / not recommended)
Modern Javascript
2. let (mutable data)
3. const (Immutable data)

Syntax
==========
keyword variableName = value;

Example:
let age = 25;
const fname = "Akbar";

Datatypes
============
- Type of data defined by data types
- JS is dynamically typed language & hence never use datatype to declare data for variable

Two Types
==========
A. Primitve Datatypes (primary, value based)
B. Non-primitive Datatypes (reference based / address)

A. Primitive
===============
1. Number
2. String
3. Boolean
4. Null
5. Undefined
--added after ES6 version--
6. BigInt (N/A automation)
7. Symbol (N/A automation)

B. Non-Primitive
=================
Object
Array
Class

typeof operator
===============================
- To understand what type of data is stored in a variable, 
we use typeof operator in JS

*/

console.log("-----Number Type------");
/*
Any numerical data like positive integer, negative integer, or decimal digit number
is stored as number type
*/
let num1 = 100;
console.log(num1);
console.log(typeof num1); //number

let salary = 89.77;
console.log("Salary is: "+salary);
console.log(typeof salary); //number

let temperature = -8;
console.log("Temp is:",temperature);
console.log(typeof temperature); //number

console.log(num1); //100
num1="Jay";
console.log(num1); //Jay
console.log(typeof num1); //string - dynamic behavior
//datatype changed from number to string

//string is a datatype, and an object as well
//string methods are used in automation

console.log("-----Boolean Type------");
/*
Boolean means true/false value
*/

let isActive = true;
console.log("Are all participants active?: "+isActive);
console.log(typeof isActive); //boolean

let isEmployed = false;
console.log("Is user employed?: "+isEmployed);
console.log(typeof isEmployed); //Boolean

console.log("-----String Type------");
/*
String
===============
- Any collection of characters is called String
- In JS, strings have two purpose:
    1. String is primitive data type
    2. String is used as Object

Ways to declare any string
================================
1. single quotation - 'Hello'
2. double quotation - "Hi there!"
3. Template string (added in ES6) - backtick - `Example string`

Note:
In Javascript there is no char type to store single character
Everything will be just string

*/

let fname = "Mitali";
console.log("First name is: "+fname);
console.log(typeof fname); //string

let email = 'mitali@gmail.com';
console.log("Email ID is: "+email);
console.log(typeof email); //string

let location = `USA`;
console.log("Location is: "+location);
console.log(typeof location); //string

let ch = 'p';
console.log(ch);
console.log(typeof ch); //string

//Template String Usecase
//for multi-line string - single and double quotes ('',"") throw errors
const poe = `Once upon a midnight dreary, while I pondered weak and weary,
many a quaint and curious 
volumes of forgotten lore`;

console.log(poe);
console.log(typeof poe); //string

//How to read data from external sources

//for string with "" Or ''
let currentYear = 2026;
console.log("Current year is: "+currentYear);
console.log("Current year is:",currentYear);

//Template string allows usage/reading of data from external sources
//**************  EXTREMELY USEFUL FOR AUTOMATION  ***************
//Syntax to read data into template string: `${variableName}`;

let age = 12;
console.log(`Age is: ${age}`);

console.log("-----Undefined Type------");
/*
Undefined Variable
=====================
- If variable is declared w/o initialization, then value and datatype of variable
will be UNDEFINED.
- In JS, there are no default values
*/

let age1;
console.log("Age is: "+age1); //undefined value
console.log(typeof age1); //undefined data type

console.log("-----Null Type------");
/*
Null Type Variable
=====================
- Data which is not known
- Also used to specify unknown data as null intentionally
- Null is primitive data type, but there is a legacy/historical JS bug,
typeof Null always comes out as Object. Retained for backwards compatibility
due to original implementation.
- Null represents intentional absence of value
*/

let userAdd = null;
console.log("User address is: "+userAdd); //null value
console.log(typeof userAdd); //Object data type

console.log("-----bigInt Type------");

let bigNum = 98309482409823490820398409238409098209434;
console.log(bigNum); 
console.log(typeof bigNum);

/*
bigInt Variable
=====================
- for big bigInt number, use small n as suffix value (at end of large num)
*/

let bigNumber = 98309482409823490820398409238409098209434n;
console.log(bigNumber); 
console.log(typeof bigNumber); //bigint

console.log(Number.MAX_SAFE_INTEGER); 
//maximum number that can be stored as biginteger
let maxSafeIntNumber = 9007199254740991n;
console.log("value is: "+maxSafeIntNumber); //
console.log(typeof maxSafeIntNumber);// bigint

let num2 = 90n;
console.log(num2); //90n
console.log(typeof num2); //number --> bigint

console.log("");
console.log("-----Sybmol Type------");
/*
Symbol
=========
- Primitive data type used to create unique identifiers
- It is applicable for Objects
- To declare unique keys into JS Objects, we use Symbol type 

Object
===========
- Object is defined as: Any real time entity which has state and behavior
- Object is instance of a class
- In JS, Object is non-Primitive

4 Ways to declare an Object in JS
===========================================
1. Object literal: constant behavior/declaration of value - key:value
2. Class level object (ES6) 
(^ Only first 2 methods relevant to Automation)

3. Constructor function (ES6)
4. Prototype based object

Note: Object is logical and physical (memory) entity
*/

console.log("-----------JS Object Literal----------")

// Curly bracket used to declare - {} ===> Object literal (req. format key:value)
let user = {};
console.log(user); //{}
console.log(typeof user); //Object

let person = {
    id: 101,
    fname: "Jay"
}
// person is object name / reference variable name
//id and fname are keys, and the RHS is values

console.log(person); //{ id: 101, fname: 'Jay' }
console.log(typeof person); //object

//CRUD Operations: Create / Read / Update / Delete

/*
Read values of an Object
===============================
1. Dot notation syntax
-------------------------
ObjectName.keyname

2. Square bracket notation
---------------------------
objectName['Key'];

In JS, all keys are always string, by default
*/

//How to read properties from Objects
console.log(person.id);         //101
console.log(person.fname);      //Jay
console.log(person[`id`]);      //101
console.log(person['fname'])    //Jay

//Add new property to existing Object
//objectName.newPropertyName = value

person.address = "Pune";
console.log(person); //{ id: 101, fname: 'Jay', address: 'Pune' }

//Any property w/o value, we cannot add in object literal
person.phone;
console.log(person); //same as above line 277

//Modify (update) any existing property from Object
person.address = "Mumbai";
person.fname = "Jayesh";
console.log(person); //{ id: 101, fname: 'Jayesh', address: 'Mumbai' }

//Delete any existing property from Object
//Syntax: delete objectName.key

delete person.address;
console.log(person); //{ id: 101, fname: 'Jayesh' }

delete person.fname;
console.log(person); // { id: 101 }

//person.id = null;
//console.log(person); // { id: null }

console.log("-----------------");

let profile1 = Symbol("QA");
console.log(profile1);          //Symbol(QA)
console.log(typeof profile1); //Symbol
//primitive symbol type data

let employee = {
    empName: "Sarang",
    empID: 687687
};

console.log(employee);
console.log(typeof employee); //object

//application1: (HR) here I wanted to assign project ID 101
employee.pid = 101;

//application2: (Payroll) here I wanted to assign project ID 201
employee.pid = 201;
//pid will be 201, will replace 101
//see solution below on line 330

console.log(employee); //{ empName: 'Sarang', empID: 687687, pid: 201 }
//Symbol type will solve this problem:
//will create unique properties for same object
//this is why we use Symbol, store multiple data on same variable
//if you want to store multiple unique key/values


let hrAppID = Symbol("pid");      //key1 
let payrollAppID = Symbol("pid"); //key2

//Syntax to assign Symbol type value as property []
//we use square bracket notation []: objectName[VariableName]
employee[hrAppID] = 101;
employee[payrollAppID] = 201;

console.log(employee);

//to extract value from Symbol type, use square bracket []
//Syntax: objectName[variableName]
console.log(employee[payrollAppID]); //201
console.log(employee[hrAppID]); //101
console.log(employee.hrAppID); //undefined
//dot notation does NOT work for Symbol type
console.log("----------------------");

let student1 = {
    fname: "Kavitha",
    subject: "Testing"
};
let student2 = {
    fname: "Kiran",
    subject: "Testing"
};
console.log(student1);
console.log(student2);

//Allocate some unique IDs to these students - use Symbol
let studentID = Symbol("id"); //unique key
student1[studentID] = 111;
student2[studentID] = 222;
console.log(student1);
console.log(student2);


