// Lesson 1: Introduction to JS

// Section 1: Linking our JS to our HTML

// We link our JS by writing <script src="script.js" defer></script> in the head of our HTML.

// Section 2: Comments
// We use comments to keep our code clean, leave notes and for testing

// ctrl + *           to comment out one line
// shift + alt + A    to comment out multiple lines

/* this 
is a 
multi-line
comment */

// Section 3: console.log

// The console.log() function prints messages to the console.
// It's an essential tool for debugging and checking what your code is actually doing.

console.log("hello world");
console.log(10);
console.log(10 + 10);

// Section 4: Variables and Data Types

// camelCase
// this is when we write the first word's letter in lowercase and subsequent first letters of words in upper case. it's used for naming variables in JavaScript.

// String (text)
let exampleString = "This is a string";
exampleString = "Now this is my string";
console.log(exampleString);

// Integer (whole number)
const exampleNumber = 42;
console.log(exampleNumber);

// Boolean (true or false)
let exampleBoolean = true;
exampleBoolean = false;
console.log(exampleBoolean);

// Array (a list of values)
let exampleArray = ["A", "B", "C"];
console.log(exampleArray);

// we can target a specific index, indexes start at 0!
console.log(exampleArray[0]);

// Object (holds key value pairs)
let person = {
  name: "Alice",
  age: 25,
  isStudent: false,
};

console.log(person);

// Undefined
let exampleUndefined;
console.log(exampleUndefined);

// Null
let exampleNull = null;
console.log(exampleNull);

// undefined vs. null
// undefined means a variable has been declared but hasn't been assigned a value.
// null is an explicit value that indicates "no value" or "intentionally empty"

// let vs. const
// Use "let" when the value of the variable might change, and "const" when it should remain constant.

// using Let
let changeableMessage = "I can change";
changeableMessage = "I have changed!";
console.log(changeableMessage);

// using const
const fixedValue = "I cannot change";
// fixedValue = "now we're gonna have a problem";
console.log(fixedValue);

// Section 5: Operators
// Operators perform calculations or comparisons.

// Arithmetic operators:
let num1 = 10;
let num2 = 5;

console.log(num1 + num2); // Addition
console.log(num1 - num2); // Subtraction
console.log(num1 / num2); // Division
console.log(num1 * num2); // Multiplication
console.log(num1 % num2); // Modulus (remainder)

// Using the + operator to concatenate (add together) strings
const firstName = "Jane";
const lastName = "Doe";
const fullName = firstName + " " + lastName;

console.log(fullName);

// Increase the counter by 1
let counter = 0;
console.log(counter);
// reassign counter to what's stored in counter and add 1 to it
counter = counter + 1;
// samb but better
counter += 1;
// best (only works with 1)
counter++;

// Increase the counter by 5
// reassign counter to what's stored in counter and add 5 to it
counter = counter + 5;
// best
counter += 5;
// worst! (only use ++ when incrementing by 1!)
counter++;
counter++;
counter++;
counter++;
counter++;

console.log(counter);

counter -= 10;
console.log(counter);

counter--;
console.log(counter);

let score = 10;
console.log("Initial score:", score);
score += 5; // Equivalent to score = score + 5;
console.log("After adding 5:", score); // 15

// Subtraction assignment (-=):
score -= 3; // Equivalent to score = score - 3;
console.log("After subtracting 3:", score); // 12

// Multiplication assignment (*=):
score *= 2; // Equivalent to score = score * 2;
console.log("After multiplying by 2:", score); // 24

// Division assignment (/=):
score /= 4; // Equivalent to score = score / 4;
console.log("After dividing by 4:", score); // 6

// Remainder assignment (%=):
score %= 5; // Equivalent to score = score % 5;
console.log("After modulus 5:", score); // 6 mod 5 equals 1

// Comparison Operators
// Comparison operators compare 2 values and always return either true or false

// Greater than
console.log(15 > 20);
// Less than
console.log(15 < 20);
console.log(15 < 15);
// Greater than or equal to
console.log(15 >= 15);
// Less than or equal to
console.log(15 <= 15);

// Equality operator
console.log(15 == "15");
// Strict equality operator (takes into account data type)
console.log(15 === "15");

// Not equal to
console.log(15 != "15");
// Strictly not equal to (takes into account data type)
console.log(15 !== "15");
