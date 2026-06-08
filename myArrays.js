//creating an array syntax arrayName = []

const age = [17, 22, 15, 18, 19]
let fruit1 = "apple"
let fruit2 = "pinneaple"
let fruit3 = "peach"

const fruits = ["apple", "pinneaple", "peach", ...age]
console.log(fruits[5]);

fruits.push("bananas")//adds elements at the end of the array(LIFO)
console.log(fruits);
fruits.unshift("oranges")// adds an elements at the beginning of the array (FIFO)
console.log(fruits)

fruits.pop();
console.log(fruits)

fruits.shift();
console.log(fruits);

//concat

let evenNums = [2, 4, 6, 8, 10];
let oddNums = [1, 3, 5, 7, 9];

let newConcArray = evenNums.concat(oddNums);

//tostring - converts arrays to string arrangement
let items = ["javascript", 14, "a", false, 5]
console.log(items);
let stingifiedArray = items.toString();
console.log(stingifiedArray);


// indexof - tells the index of the given item in the array from 0 to last
let languages = ["java", "javascript", "python", "c", "c++", "ruby"]

let index = languages.indexOf("javascript");
console.log(index);

//forEach - loops through a given list
function printLanguages(languages){
    console.log(languages)
}

languages.forEach(printLanguages);