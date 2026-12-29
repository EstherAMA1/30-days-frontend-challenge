// Greeting Function
function greet(name = "friend") {
    console.log(`Hi ${name}!`);
}

greet("Esther");
greet("Dr. Ella");
greet();

// addition function swapped to arrow
const add = (a, b) => a + b;

const result = add(16, 24);
console.log(result);

// discount calculation with returned discounted price
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const discountedPrice = calculateDiscount(8000, 5);
console.log(discountedPrice);

// Boolean related function
function isAdult(age) {
    return age >= 18;
}

if (isAdult(20)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}



