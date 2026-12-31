// Select counter elements
const display = document.querySelector("#display");
const addButton = document.querySelector("#add-button");
const subtractButton = document.querySelector("#subtract-button");
const resetButton = document.querySelector("#reset-button");

// Store the current bag quantity
let count = 0;

display.textContent = count;

function addOne() {
    count++;
    display.textContent = count;
}

addButton.addEventListener("click", addOne);

function subtractOne() {
    count--;
    display.textContent = count;
}

subtractButton.addEventListener("click", subtractOne);

function resetCount() {
    count = 0;
    display.textContent = count;
}

resetButton.addEventListener("click", resetCount);

// Select appreciation message elements
const customerNameInput = document.querySelector("#customer-name");
const greetingMessage = document.querySelector("#greeting-message");

customerNameInput.addEventListener("input", () => {
    greetingMessage.textContent = `Thank you for your order, ${customerNameInput.value}!`;
});

// Select order form elements
const orderForm = document.querySelector("#order-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const message = document.querySelector("#message");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email address.";
        message.className = "error";
    } else {
        message.textContent = `Thank you, ${name}! Your order details have been received. Your order will be confirmed once payment is received.`;
        message.className = "success";
        orderForm.reset();
    }
});