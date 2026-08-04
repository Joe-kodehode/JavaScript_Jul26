// Functions

// A function is a block of code designed to do one specific task. It lets you write code once and reuse it, keeping your program clean and organized. However, the function won't do anything until you call it / invoke it.

// Section 1: Function Declarations and Hoisting

// This function prints a simple greeting to the console when it is called.

function sayHello() {
  console.log("Hello world");
}

sayHello();

// Section 2: Arrow Functions

const arrowFunction = () => {
  console.log("Hello from the arrow function");
};

arrowFunction();

// Section 3: Return and Scope

function exampleOne() {
  console.log(
    "This function logs a message without returning any value from the function",
  );
}

exampleOne();

function exampleTwo() {
  const myMessage = "This function returns a message.";

  return myMessage;
}

console.log(exampleTwo());

// When we use the return keyword, the data leaves the function and is sent to the function call.

// As soon as we run a 'return', we exit the function and no lines below are read.

// Section 4: Functions with Paramaters and Arguments

// Hard-coded ❌
function add() {
  return 3 + 4;
}

console.log(add());

// Soft-coded / Dynamic ✅

function minus(num1, num2) {
  return num1 - num2;
}

console.log(minus(10, 3));

console.log(minus(500, 100));

// A greeter function that uses parameters and template literals.

const greeter = (name, timeOfDay) => {
  // return "Good" + " " + timeOfDay + " " + name;
  return `Good ${timeOfDay} ${name}`;
};

console.log(greeter("Henry", "Evening"));

console.log(greeter("Bill", "Afternoon"));

// 1. Not everyone is called Joe ✅
// 2. It's not always morning ✅
// 3. Use a template string instead of many strings added together ✅

// Section 5: Implicit Return in Arrow Functions

// const adder = (num1, num2) => {
//   return num1 + num2;
// };

const adder = (num1, num2) => num1 + num2;

console.log(adder(10, 5));
console.log(adder(256, 123));

// Section 6: Calculator function using Switch

function calculator(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "/":
      return num1 / num2;
    case "*":
      return num1 * num2;
    default:
      return "Invalid Operator deteced";
  }
}

console.log(calculator(10, 5, "+"));
console.log(calculator(10, 5, "-"));
console.log(calculator(10, 5, "/"));
console.log(calculator(10, 5, "*"));
console.log(calculator(10, 5, "cheese"));

// Section 7: Updating a Global Variabla via a Function

// We're making a game and we want to adjust the player's health.

let health = 100;

const updateHealth = (direction, amount) => {
  if (direction === "up") {
    health += amount;
    if (health > 200) {
      health = 200;
    }
  } else if (direction === "down") {
    health -= amount;
    if (health <= 0) {
      console.log("You died");
      health = 100;
    }
  } else {
    console.log("error");
  }
};

updateHealth("up", 50);
console.log(health);

updateHealth("up", 300);
console.log(health);

updateHealth("up", 300);
console.log(health);

// 1. We want to gain OR lose health ✅
// 2. It's hard coded to 20. ✅
// 3. Log "You died" and reset the health to 100 if health reaches 0 ✅
// 4. Max hp is 200! ✅

// Section 8: Template literal and ternary in a function

// Create a function that checks if a certain fruit is in the array.
// If it is, console.log "The array does contain the fruit".
// If it's not, console.log "The array does not contain the fruit."

const fruits = ["Banana", "Apple", "Pear", "Kiwi"];

const checkFruit = (fruit) =>
  `The array does ${fruits.includes(fruit) ? "" : "not"} include the fruit`;

console.log(checkFruit("Apple"));
console.log(checkFruit("Grapes"));
