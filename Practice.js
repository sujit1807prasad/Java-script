/*#Your first JavaScript program
#Create a new file:
#script.js*/

console.log("Hello World!");
console.log("Welcome to JavaScript");
console.log("My name is Sujit");


/*#Explanation
#console is used to access the browser or Node.js console.
#log() displays information.
#Text inside quotation marks is called a string.
#; marks the end of a statement (usually optional in JavaScript*/


"""#JavaScript variables
/*#A variable is a named container used to store data.
#JavaScript has three main ways to declare variables.
#Keyword Description
#var Older way to declare variables
#let Used for variables whose values can change
#const Used for bindings that cannot be reassigned"""*/

let name = "Sujit";
let age = 19;
const country = "India";

console.log(name);
console.log(age);
console.log(country);

/*Difference between let, const and var*/

var a = 10;
a = 20;

let b = 30;
b = 40;

const c = 50;
// c = 60;  // Error

console.log(a);
console.log(b);
console.log(c);


/*#Remember: const prevents reassignment, but objects and arrays declared with const can still have their contents modified.


  #Data types in JavaScript
#JavaScript has eight main data types.
#Data type Example
#String "Hello"
#Number 100
#BigInt 123n
#Boolean true
#Undefined undefined
#Null null
#Symbol Symbol("id")
#Object {name: "Sujit"}
#Example*/

  let name = "Sujit";
let age = 19;
let marks = 85.5;
let passed = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof marks);
console.log(typeof passed);

/*#Practical program: Addition of two numbers*/
let a = 10;
let b = 20;

let sum = a + b;

console.log("Sum =", sum);
/*Practical program: User input
#In a browser, you can use prompt():*/

let name = prompt("Enter your name");

console.log("Welcome " + name);

/*Print your name, age and college
#Program:*/
let name = "Sujit Prasad";
let age = 19;
let college = "BadriPrasad Institute of Technology";

console.log("Name:", name);
console.log("Age:", age);
console.log("College:", college);

/*Add three numbers
#Program:*/

  let a = 10;
let b = 20;
let c = 30;

let sum = a + b + c;

console.log("Sum =", sum);


/*Calculate the area of a rectangle
#Formula: Area = length*breadth */

let length = 10;
let breadth = 5;

let area = length * breadth;

console.log("Area of Rectangle =", area);

/*Conditional Statements in JavaScript
#Definition: Conditional statements are used to execute different blocks of code depending on whether a condition is true or false.
#Types of conditional statements
#if statement
#if-else statement
#else-if ladder
#Nested if statement
#switch statement!"

/*if statement
Executes code when the condition is true.*/

  let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote");
  }

/* if-else statement
Executes one block if the condition is true and another if it is false.*/

  let age = 16;

if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
  }


/*else-if ladder
Used when we have multiple conditions.*/

let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Fail");
}

/*switch statement
Used to execute different blocks based on a particular value.*/

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}

  




