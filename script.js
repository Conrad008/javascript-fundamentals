// this is a single line comment
/*
this is a multiline comment
*/

// javascript variables
/*
a named container used to store data that can be used later.
*/
//declaration
// the let variable is used for the variables that are mutable(can be changed)
let userName;
let name = "Conrad";//variable Assignment
console.log(name);
console.log(userName);//output is undefined
userName = "Kipngeno";//variable assignment
console.log(userName);
userName = "Tumaini";
console.log(userName);

//const keyword is used on immutable data
const userEmail = "kipngeno7180@gmail.com";
console.log(userEmail);

// var keyword was used on mutable(changeable) data
var myName ="Ruto";
myName ="charles"
console.log(myName);

let person1 ="cheche";//variable name canot begin with a number but end with it
console.log(person1);

let _code ="javascript";//cannot start with a hyphen but underscore
console.log(_code);

let myEmail;//camel case naming
let my_user_email;//snake case naming
let userprofile;//pascal case naming

// primitive data types
// data types
// 1.strings - text based data
let myString = " a list of characters or text based data";
console.log(typeof(myString));

// 2. numbers - intergers, decimals 
let myNum = 15;
let myNum2 = 15.0;
console.log(typeof(myNum));
console.log(typeof(myNum2));

// 3.boolean - "true or false" return
let num = true;
console.log(num);

// 4. undefined - for unassigned variables

let course;
console.log(course);//output is undefined

// 5. bigint -very large number
let veryLargeNumber = 923755623463246592357n;
console.log(veryLargeNumber + 1n);
console.log(veryLargeNumber + 2n);

// 6. symbols - used to create private or hidden properties
const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2);

//operators - special symbols that perform operations on variables and values 

// 1. arithmetic operations - perform arithmetic calculation
/*
= addition (1 + 1)
= subtraction (1 - 1)
= division (1 / 1)
= multiplication (1 * 1)
*/

//modulo - returns the  remainder 

let num1 = 5 % 2;
console.log(num1);

let num2 =5;
console.log( --num2);
console.log( num2 **3 );

//2. Comparison operators
// == equal to    3 == 5  // false
// != not equal to    3 != 4  // true
// === strictly equal to    3 === "3"  // false  
// !== not strictly equal to    3 !=== "3"  // true
// >    greater than    4 > 4  // false
// <    less than    4 < 5  // false
// 
//
//
let a=4, b=5
console.log(a < b)


//while loop - repeate some code while a condition is true ininitely


    /*some code then it will go to the end and if the condition is still true it 
    will execute it again that is why its a loop*/

   
/*
var age = 5;

while(age < 10) {

    console.log("your age is less than 10");
    age++;
}

 document.write("you are now over 10");
 */

//SWITCH statements = used as areplacement to many if statements

 let day = "pizza";

 switch(day){
    case 1:
        console.log("it is monday");
        break;
    case 2:
        console.log("it is tuesday");
        break;
    case 3:
        console.log("it is wednesday");
        break;
    case 4:
        console.log("it is thursday");
        break;
    case 5:
        console.log("it is friday");
        break;
    case 6:
        console.log("it is saturday");
        break;
    case 7:
        console.log("it is sunday");
        break;
    default:
        console.log('is not a day');
    }

//functions - these are reusable section of code
//          - decleare the code once and call on it whenever you want to execute the code
// function(parameters){code to be used}

function happyBirthday(username, age){
    console.log("happy birthday to you");
    console.log("happy birthday to you");
    console.log(`happy birthday dear ${username}`);
    console.log(`you are ${age} years old`);
}

happyBirthday("conrad", 18);
happyBirthday(18, "conrad");

function add(x, y){
    return x + y;
}
console.log(add(2, 6))

function subtract(x, y){
    return x - y;
}

console.log(subtract(2, 3));

function multiply(x, y){
    return x * y;
}
console.log(multiply(5, 2));

function divide (x, y){
    return x / y;
}
console.log(divide(8, 4));

//if
//if...else
//if...else...if...else
//ternary operator

/* 

let age = 10;
if(age >- 18){
   console.log("you can vote"):
}
*/

/*
let age = 12;
if (age >= 18){
    console.log("you can vote");
}
else{
    console.log("too young to vote")
}

*/

/*
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

const firstNumber = parseFloat(prompt("Enter the first number:"));
// parseFloat converts the input string into a number
const operator = prompt("Enter an operator (+, -, *, /):");
const secondNumber = parseFloat(prompt("Enter the second number:"));

let result;

switch (operator) {
    case "+":
        result = add(firstNumber, secondNumber);
        break;
    case "-":
        result = subtract(firstNumber, secondNumber);
        break;
    case "*":
        result = multiply(firstNumber, secondNumber);
        break;
    case "/":
        result = divide(firstNumber, secondNumber);
        break;
    default:
        result = "Invalid operator entered.";
}
alert(`Result: ${firstNumber} ${operator} ${secondNumber} = ${result}`);
console.log(`Result: ${firstNumber} ${operator} ${secondNumber} = ${result}`);

*/

/*
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
};

const firstNumber = parseFloat(prompt("Enter the first number:"));
const operator = prompt("Enter an operator (+, -, *, /):");
const secondNumber = parseFloat(prompt("Enter the second number:"));

let result;
switch (operator) {
    case "+":
        result = add(firstNumber, secondNumber);
        break;
    case "-":
        result = subtract(firstNumber, secondNumber);
        break;
    case "*":
        result = multiply(firstNumber, secondNumber);
        break;
    case "/":
        result = divide(firstNumber, secondNumber);
        break;
    default:
        result = "Invalid operator entered.";
}

alert(`Result: ${firstNumber} ${operator} ${secondNumber} = ${result}`);
console.log(`Result: ${firstNumber} ${operator} ${secondNumber} = ${result}`);

*/

//events
number = 10;
document.getElementById("output").innerHTML =
"the number is : " + number;

function submit(){
    alert("button was clicked")
}

const btn = document.getElementById("subscribe")
function subscribe(){
    btn.addEventListener(`click`, () => {
        alert("thanks for subscribing!")
    })
}
subscribe();

document.cookie = "username=ConradRuto, theme:dark"
console.log(document.cookie)

function createCookie(){
    const key = "session_token";
    const value = "gtdgu48787er";
    const maxAge = "max-age" + 3600;
    const path = "path=/";
    const security = "secure; sameSite=lax";

    document.cookie = `${key}=${value}; ${maxAge}; ${path}; ${security} `
}
createCookie();