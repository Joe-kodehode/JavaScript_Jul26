// Week 3 recap

// Section 1:

const fruitNames = ["Apple", "Banana", "Mango", "Grapes", "Pear", "Orange"];

for (let i = 0; i < fruitNames.length; i += 2) {
  console.log(fruitNames[i]);
}

for (let fruit of fruitNames) {
  console.log(fruit);
}

// Section 2: Looping with conditions

const numbers = [12, 5, 8, 130, 44, 3, 22];

for (let number of numbers) {
  if (number < 10) continue;
  if (number > 100) break;

  console.log(number);
}

// Section 3: The while loop

// 1-10
const randomNumber = Math.floor(Math.random() * 10) + 1;

let guess = 0;

// while the condition comes back true, the loop will run. When it comes back false, the loop stops. Make sure it will eventually come back false!!
while (guess !== randomNumber) {
  guess++;
  console.log(`Guessing: ${guess}`);
  if (guess === randomNumber) {
    console.log(`Correct! The number was: ${randomNumber}`);
  }
}

// Section 4: Object review

const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  pages: 310,
};

console.log(book.pages); // dot notation
console.log(book["pages"]); // bracket notation

console.log(book);
// updating an existing value
book.pages += 10;

console.log(book);
console.log(book.pages);

// creating a completely new key value pair
// published    1937
book.published = 1937;

console.log(book);

// Section 5: Looping through an object using dynamic keys

// a 'for in' loop, loops over an entire object.
// we make a "key" variable which will hold a different key each loop
// using bracket notation, we can also target the values of those keys

for (let key in book) {
  console.log(key);
  console.log(book[key]);
}

// book["title"];
// book["author"];
// book["pages"];
// book["published"];

// Section 6: Array of Objects

const fruits = [
  {
    name: "Apple",
    color: "Red",
    calories: 52,
    price: 3.5,
    country: "USA",
  },
  {
    name: "Banana",
    color: "Yellow",
    calories: 89,
    price: 1.2,
    country: "Ecuador",
  },
  {
    name: "Orange",
    color: "Orange",
    calories: 47,
    price: 2.8,
    country: "Spain",
  },
  {
    name: "Strawberry",
    color: "Red",
    calories: 32,
    price: 6.0,
    country: "Mexico",
  },
  {
    name: "Mango",
    color: "Orange",
    calories: 60,
    price: 4.0,
    country: "India",
  },
  {
    name: "Grapes",
    color: "Green",
    calories: 69,
    price: 1,
    country: "Italy",
  },
  {
    name: "Pineapple",
    color: "Brown",
    calories: 50,
    price: 3.0,
    country: "Costa Rica",
  },
];

// DRY - Don't repeat yourself

for (let fruit of fruits) {
  console.log(`${fruit.name} is a ${fruit.color} fruit from ${fruit.country}`);
}

// Apple is a red fruit from USA

// Describe each fruit!
// name
// color
// country

// Section 7: Find the cheapest fruit

// loop over the array
// compare prices
// after the loop, console.log the cheapest fruit
// make a variable that updates to hold the cheapest fruit's name
// make a variable that updates to hold the cheapest fruit's price

let cheapestName = "";
let cheapestPrice = Infinity;

for (let fruit of fruits) {
  if (fruit.price < cheapestPrice) {
    cheapestName = fruit.name;
    cheapestPrice = fruit.price;
  }
}

console.log(cheapestName, cheapestPrice);

// Section 8: Adding and Removing properties in a loop

for (let fruit of fruits) {
  fruit.good = true;
}

for (let fruit of fruits) {
  delete fruit.good;
}
console.log(fruits);

// Section 9: Describe a fruit using a function

const describeFruit = (fruit) =>
  `${fruit.name} contains ${fruit.calories} calories and costs ${fruit.price}kr per kg.`;

console.log(describeFruit(fruits[0]));
console.log(describeFruit(fruits[5]));
