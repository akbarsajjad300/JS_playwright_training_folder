/*
To perform functionality group of statements we define within function

JS supports 2 type sof function
=================================
1. Function declaration
2. Function Expression
    2.a Anonymous Function - 
    2.b 

*/
console.log("---------Function declaration-------");
function test1()
{
    console.log("Function declaration is called");
};

//call
test1();
console.log(typeof test1); //function

console.log("---------Anonymous Function-------");
let test2 = function()
{
    console.log("Anonymous function is calling...");
};

//call
test2();
console.log(typeof test2); //function

console.log("---------Arrow Function-------");

//need fucntion call, so assign to variable
let test3 = () => {
    console.log();
}