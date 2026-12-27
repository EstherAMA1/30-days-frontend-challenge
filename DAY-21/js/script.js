// Practicing arithmetics operations
let number = 12;

console.log(number + 7);
console.log(number - 4);
console.log(number * 2);
console.log(number / 6);
console.log(number % 5);
// Practicing arithmetic shortcuts
number += 4;
console.log(number);

number++;
console.log(number);
// Practicing comparison operators
console.log(number > 11);
console.log(number < 17);
console.log(number >= 22);
console.log(number <= 16);
console.log(number === 24);
console.log(number !== 19);
// Voting eligibility checker
const age = Number(prompt("Enter your age"));

if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}
// Grade calculator
const score = Number(prompt("Enter your score"));

if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}
// Practicing logical operators

// AND: Login check
const username = "Esther";
const password = "12345";

console.log(username === "Esther" && password === "12345");

// OR: Weekend check
const day = "Saturday";

console.log(day === "Saturday" || day === "Sunday");

// NOT: Reverse a boolean value
const isLoggedIn = true;

console.log(!isLoggedIn);



/*// Results remark
const score = Number(prompt("Enter your score"));

if (score >= 50) {
    console.log("You passed, move to the next class.");
} else {
    console.log("You failed, you are to resit examination .");
}*/