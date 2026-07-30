// Conditionals in JavaScript

// Section 1: the Typeof operator

// const myVariable = "Hello, world";
// const myVariable = 10;
const myVariable = true;

// console.log(typeof myVariable);

// Section 2: If, else if, else

// Basic "if statement"

const temperature = -5;

if (temperature > 25) {
  console.log("It's a hot day!");
} else if (temperature > 15) {
  console.log("It's a warm day");
} else if (temperature >= 0) {
  console.log("It's a chilly day");
} else {
  console.log("It's freezing!");
}

if (typeof dataType === "boolean") {
  console.log("It's a boolean!");
} else if (typeof dataType === "string") {
  console.log("It's a string!");
}

// Section 3: Logical Operators: AND && and OR ||

// &&
const age = 20;
const hasLicence = true;

if (age >= 18 && hasLicence) {
  console.log("You are allowed to drive!");
}

// ||

const day = "Hamburger";

if (day === "Saturday" || day === "Sunday") {
  console.log("It's the weekend! Yipee!");
} else if (
  day === "Monday" ||
  day === "Tuesday" ||
  day === "Wednesday" ||
  day === "Thursday" ||
  day === "Friday"
) {
  console.log("It's a weekday!");
} else {
  console.log("Please enter a vaid day!");
}

// Using both && + ||

const referal = false;
const firstShop = false;
const premiumMember = true;

// if the user has been referred AND it's their first shop, give a discount OR they are a premium member

if ((referal && firstShop) || premiumMember) {
  console.log("You are eligible for a discount");
} else {
  console.log("No discount for you!");
}

// Section 4: Ternary

const isMember = true;

// if they are a member, they pay $5. If they are not a member, they pay $10

const deliveryCost = isMember ? "$5" : "$10";

console.log(deliveryCost);

// Section 5: Switch case Statements

const fruit = "banana";

switch (fruit) {
  case "apple":
    console.log("Apples are delicious!");
    break;
  case "banana":
    console.log("Bananas are a great source of potassium");
    break;
  case "orange":
    console.log("Oranges are full of vitamin C");
    break;
  default:
    console.log("Unknown fruit selected.");
}

// Use if / else if → for complex or varied conditions
// Use switch → for one variable with many fixed values

// Section 6: Truthy and Falsey

// In JavaScript, some values are automatically considered "truthy" (true) or "falsey" (false) when used in conditions.

const value = "";

if (value) {
  console.log("This is true!");
} else {
  console.log("This is false!");
}

// True
// A string with value
// A positive number
// A negative number
// An array with values inside
// An empty array
// An Object with value
// An empty Object

// False
// A string with no value
// Zero
// Undefined
// Null
// NaN (Not a number)

// Section 7: Template literal / Template string

const firstName = "Jebediah";
const lastName = "Springfield";
const userLocation = "Springfield";

const greeting =
  "Welcome to our website" +
  " " +
  firstName +
  " " +
  lastName +
  " " +
  "from" +
  " " +
  userLocation;

const betterGreeting = `Welcome to my website ${firstName} ${lastName}`;

console.log(betterGreeting);
