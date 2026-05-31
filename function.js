//functions - these are reusable section of code
//          - decleare the code once and call on it whenever you want to execute the code
// function(parameters){code to be used}

function happyBirthday(username, age){
    console.log("happy birthday to you");
    console.log("happy birthday to you");
    console.log(`happy birthday dear ${username}`);
    console.log(`you are ${age} years old`);
}
happyBirthday();//calling the function
happyBirthday("conrad", 18);
happyBirthday(18, "conrad");

function add(x, y){
    return x + y;
}
console.log(add(2, 6));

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

function welcome(name = "guest"){
    console.log(`hello ${name}`)

}
welcome("conrad");

function display(){
    console.log("this will be returned ?")
    return "returning the function";
    //unreachable code block
    console.log("anything for me ?")
}

let message = display();
console.log(message);

function square(a){
    return a * a;
}

console.log (square(4));

function fizzBuzz(n){
   for (i = 1; i<= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("fizzBuzz");
    } else if (i % 3 === 0) {
        console.log("fizz")
    } else if (i % 5 === 0) {
        console.log ("Buzz")
    }
    else (
        console.log(i)
    )

   }
}

fizzBuzz(20)

const fizzBuzzArrow = (n) => {
    for (let i = 1; i <= n; i++){
        console.log(
            (i % 3 === 0 && i % 5 === 0 ? "fizzBuzz" : "") +
            (i % 3 === 0 ? "fizz" : "") +
            (i % 5 === 0 ? "Buzz" : "") || i)
    }
}