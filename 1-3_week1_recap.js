// Lesson 3: Recap of week 1

// Section 1: Variables, Data Types and Operators

// Scenario: An online store.

const storeName = "Tech Haven";
const productName = "Wireless Earbuds";
let productPrice = 900;
let productQuantity = 4;
let isInStock = true;
const productTags = ["audio", "wireless", "accessory"];
let discount; // undefined

console.log(storeName, productPrice, productQuantity, isInStock, productTags);

// Operators.

// Calculate the total value of my wireless earbuds.

const totalValue = productPrice * productQuantity;

console.log(totalValue);

// Increase the price by 100
// productPrice = productPrice + 100;
productPrice += 100;
console.log(productPrice);

// Decrease our productQuantity by 1 (we sold a product!)
productQuantity--;
console.log(productQuantity);

// Find the remainder when total cost is divided by 700
const remainder = totalValue % 700;
console.log(totalValue);
console.log(remainder);

// Section 2: Conditionals and Logical Operators (&& / ||)

// Decide on a promotional messaged based on users basket size.

let basketSize = 1;

if (basketSize > 4000) {
  console.log("Congratulations, you qualify for a discount!");
} else if (basketSize > 3500) {
  console.log("You're close to a discount! Spend 4000 or more!");
} else {
  console.log("Shop for over 4000 to get a discount!");
}

discount = false;
isInStock = false;
productQuantity += 100;

// give the user a 15% discount message in the console IF isInStock is true AND discount is true OR productQuantity is over 10

// if ((isInStock && discount) || productQuantity > 10) {
//   console.log("You get a 15% discount");
// }

// if (isInStock && (discount || productQuantity > 10)) {
//   console.log("You get an 15% discount");
// }

if ((isInStock && discount) || productQuantity > 10) {
  console.log("Congrats, you get a 15% discount");

  let discountGiven = productPrice / 15;

  console.log(productPrice);
} else if ((!isInStock && discount) || productQuantity > 10) {
  console.log("Sorry, this product is not available");
}

// Ternary

// if basket size is greater than 5000, shippingCost is set to "gratis frakt" otherwise shippingCost is set to "79nok"

console.log(basketSize);

basketSize += 6000;

const shippingCost = basketSize >= 5000 ? "gratis frakt" : "79kr";

console.log(shippingCost);

// Switch statement: Display a message based on the product's category.

const category = "kitchen";

switch (category) {
  case "accessory":
    console.log("This product is in our Accessories section");
    break;
  case "audio":
    console.log("This product is in our Audio department");
    break;
  case "gadget":
    console.log("This product is in our gadgets section");
    break;
  default:
    console.log("Unrecognized category");
}

// Section 3: Typeof and Truthy / Falsey

console.log(typeof productName);
console.log(typeof productPrice);
console.log(typeof isInStock);
console.log(typeof productTags);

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

// Section 4: Template String recap

const firstName = "Joe";
const lastName = "Miller";
const city = "Newcastle";
const country = "England";

// Welcome, Alex Miller from London, England

// const welcomeMessage =
//   "welcome, " + firstName + " " + lastName + " from " + city + " " + country;

const welcomeMessage = `Welcome, ${firstName} ${lastName} from ${city}, ${country}`;

console.log(welcomeMessage);

const productInfo = `We currently have ${productQuantity} ${productName} in stock. The department tags for this product are: ${productTags}`;

console.log(productInfo);

// Section 5: Mixing Ternary and Template String

// if the basket size is over 5000 they get free delivery

// You are eligible for free delivery
// You aren't eligible for free delivery

basketSize = 5;

// message to user for free delivery. uses ternary for are/arent
const freeMessage = `You ${basketSize >= 5000 ? "are" : "aren't"} eligible for free delivery.`;

console.log(freeMessage);
