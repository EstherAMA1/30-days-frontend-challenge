// Array of five hobbies
var hobbies = ["Watching Movies", "Beading", "Gaming", "Writing"];

// Printing the first hobby
console.log(hobbies[0]);

// Printing the number of hobbies
console.log(hobbies.length);

// Adding a new hobby
hobbies.push("Eating");
console.log(hobbies);

// Removing the last hobby
hobbies.pop();
console.log(hobbies);

// Changing an item using its index
hobbies[3] = "baking";
console.log(hobbies);

// for
for (let i = 0; i < 11; i++) {
    console.log(i);
}

// Printing 4 times table
const multiplier = 4;

for (let i = 1; i <= 12; i++) {
    console.log(multiplier + " x " + i + " = " + (multiplier * i));
}

// Printing every hobby in the array
for (const hobby of hobbies) {
    console.log(hobby + " is fun! ");
}

// Countdown from 5 to 1
let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

// Adding numbers in an array together to find total
const numbers = [6, 13, 8, 10, 16];
let total = 0;

for (const number of numbers) {
    total += number;
}

console.log("total = " + total);
