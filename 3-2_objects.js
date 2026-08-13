// Objects

// Section 1: What is an Object?

// An object stores related data in key-value pairs

const person = {
  name: "Alice",
  age: 28,
  job: "designer",
};

// console.log(person);
console.log(person.age); // access with dot notation
console.log(person["age"]); // access with bracket notation

// Dot vs bracket:
// - Use dot when you know the key name at code time: person.name
// - Use brackets when the key is dynamic or not a valid identifier: person[key]

// Section 2: Creating, Modifying and Deleting

person.country = "Norway"; // add a new key value pair
person.age = 29; // change a value in an existing key
delete person.country;

console.log(person);

// Section 3: Looping through an object using 'for in' loop.

const user = {
  name: "Joe",
  age: 38,
  location: "Stavanger",
  hobbies: "gaming",
};

// for of = array
// for in = object

for (let key in user) {
  console.log(key); // logs the key
  console.log(user[key]); // logs the value
}

// console.log(user["name"]);
// console.log(user["age"]);
// console.log(user["location"]);
// console.log(user["hobbies"]);

// Dynamic key access is useful when you don’t know the property name in advance, like when looping through an object or handling user input.

// Section 4: Nested objects and arrays

const userData = {
  firstName: "Olav",
  lastName: "Hansen",
  age: 31,
  isMember: true,
  hobbies: ["Golf", "Hiking", "Cinema"],
  address: {
    streetName: "Solskinnsgaten",
    streetNumber: 38,
    postCode: 4050,
  },
};

// console.log(userData);
console.log(userData.lastName);
console.log(userData.hobbies);
console.log(userData.hobbies[2]);
console.log(userData.address.streetNumber);

// Section 5: Object Array // Array of Objects

const products = [
  { productName: "Shirt", productId: 5, stock: 32 },
  { productName: "Pants", productId: 6, stock: 5 },
  { productName: "Socks", productId: 10, stock: 22 },
];

console.log(products[2].stock);

for (let product of products) {
  console.log(
    `${product.productName}, Product ID: ${product.productId} has ${product.stock} in stock`,
  );
}

// Section 6: Descriptive Sentences with Objects

const people = [
  {
    name: "Thomas",
    isMember: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    isMember: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    isMember: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    isMember: true,
    age: 28,
    hobbies: ["coding", "games", "memes"],
  },
  {
    name: "Phillip",
    isMember: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
  {
    name: "Otto",
    isMember: true,
    age: 36,
    hobbies: ["movies", "cinema", "music", "warhammer", "art", "board games"],
  },
  {
    name: "Annabelle",
    isMember: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping", "larping"],
  },
  {
    name: "Cathy",
    isMember: false,
    age: 18,
    hobbies: ["design"],
  },
];

// Let's write a 'for of' loop which console logs:
// 1. The persons name ✅
// 2. The persons age ✅
// 3. If they are a member ✅
// 4. A random hobby ✅ ❓

// "Cathy is 18 years old, is a member and enjoys css"

for (let person of people) {
  const member = person.isMember ? "" : "not ";

  // random number between 0-person.hobbies.length to target a random hobby
  const randomNum = Math.floor(Math.random() * person.hobbies.length);
  console.log(randomNum);

  console.log(
    `${person.name} is ${person.age} years old, is ${member}a member and enjoys ${person.hobbies[randomNum]}`,
  );
}

// Section 7: Working with Object data

// Calculate the total age of all the people

let totalAge = 0;

for (let person of people) {
  totalAge += person.age;
}

console.log(totalAge);

// Section 8: Combining Hobbies using Spread Syntax

const allHobbies = [];
for (let person of people) {
  allHobbies.push(...person.hobbies);
}

console.log(allHobbies);

// Section 9: Adding new properties to Objects in an Array

for (let person of people) {
  person.deliveryFee = person.isMember ? "Free" : "100kr";
}

console.log(people);

// --------------------------------------
// Summary
// --------------------------------------

// ✅ Objects use key-value pairs to store data.
// ✅ Dot and bracket notation let you access or update values.
// ✅ Objects can contain arrays, other objects, or even functions.
// ✅ You can loop through objects with for...in.
// ✅ Arrays can contain objects and be used with loops.
// ✅ Spread syntax can flatten nested arrays.
// ✅ You can dynamically add or modify object properties.
