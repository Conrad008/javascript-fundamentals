// concatination means joining of strings

function generateReport(){
    const moduleName = "Authentication";
    const status = "stable";
    const testCoverage = 94;

    const report = "Module: " + moduleName + " | status: " + status + " | coverage: " + testCoverage + " % "
    return report;
}

console.log(generateReport())

const User = {
    "FirstName": "conrad",
    "LastName": "Kipngeno",
    "IsActive": true
}

function interpolation(user){
    return `system notification: user: ${user.FirstName} ${user.LastName} 
    Access status: ${user.IsActive}`

}

console.log(interpolation(User));

function welcome(userProfile){
    return `system notification: welcome back: ${userProfile.Name1} ${userProfile.Name2} 
    activity status: ${userProfile.activity}`
}

const userProfile = {
    "Name1": "Mike",
    "Name2": "Jack",
    "activity": "active now"
}
 console.log(welcome(userProfile));
 

 //scoping in js
 function greet(){
    //local scope
    var message = "hello "
    var name = "idah"
    console.log(`${message} ${name}`)
 }
 greet()
//trying to access local variables outside the function returns not defined
//console.log(`${message} ${name}`)
console.log("cannot access the local variable");

function display_scope(){
    let message = "i am a local variable"//local var

    if (true) {
        let message = "i am a block scope variable"//block var
        console.log (`inner scope: ${message}`)
    }
    console.log (`outer scope: ${message}`)
        
    
} 
display_scope()

console.log(test);
var test = 4

//console.log(myMessage)

//let myMessage;
//console.log(myName)
//const myName = "conrad";

greetings();

function greetings(){
    console.log("welcome to hoisting!")
}
ageNow();

function ageNow(){
    console.log("i am now 18")
}