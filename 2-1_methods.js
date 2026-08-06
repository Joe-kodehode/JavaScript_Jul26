// Methods (built-in functions)

// A method in JavaScript is a built-in function that you use with a specific type of data, like strings, numbers or arrays. It lets you do something with that data—like change it, check it, copy or access part of it. Some methods alter the original piece of data, others don't alter the original!

// Section 1: String Methods

const text = "     Hello, JavaScript World World!     ";

console.log(text.trim()); // removes whitespace from both ends of the string, does not alter original
console.log(text.toUpperCase()); // converts the string to all uppercase
console.log(text.toLowerCase()); // converts the string to all lowercase
console.log(text.indexOf("JavaScript")); // returns the starting index of the passed in string
console.log(text.slice(5, 10)); //extracts characters from index 5-10. Starting index is included, end index is not included. Does not alter the original.
console.log(text.replace("World", "Universe")); // replaces the first instance of the passed in word, with the new word
console.log(text.replaceAll("World", "Galaxy")); // replaces all instances of the passed in word, with the new word
console.log(text.charCodeAt(6)); // unicode
console.log(text.repeat(3)); // repeats the string
console.log(text.length); // returns the number of characters in the string. Starts at 1, not 0! We're not checking index!

// Section 1.1: Converting a String into an Array
console.log(text.trim().split(" "));

// Section 1.2: Converting a String into a number
let numberString = "123.45xyz";

console.log(Number(numberString)); // Return the string turned into a number, returns NaN if any part is invalid

console.log(parseInt(numberString)); // Returns the string as an integer (whole number). Will remove any decimal or text

console.log(parseFloat(numberString)); //Returns the string as a float (whole number + decimals). Will remove text

// Section 2: Array Methods
const colors = ["Red", "Green", "Blue"];

console.log(colors.length);

console.log(colors.includes("Red")); // checks if the array includes the passed in string. returns true or false.
colors.pop(); // remove the last element in the array
console.log(colors);
colors.push("Yellow"); // adds a new element to the end of the array
console.log(colors);
colors.shift(); // remove the first element in the array
console.log(colors);
colors.unshift("Purple"); // adds a new element to the beginning of the array
console.log(colors);
colors.splice(0, 2, "Orange", "Pink", "Brown"); // replaces elements in the array. Syntax: splice(starting index, amount to remove, elements to replace with)
console.log(colors);
const splicedColors = colors.toSpliced(0, 1, "Chartruse", "Maroon"); // Same as .splice BUT doesn't alter the original!
console.log(splicedColors);

const unsortedArray = [3, 1, 5, 1, 5, 8, 4, 3];
// unsortedArray.sort(); // sorts the array, alters the original
const sortedArray = unsortedArray.toSorted(); // sorts the array, doesn't alter original so we have to store it in a new variable
console.log(unsortedArray);
console.log(sortedArray);
console.log(sortedArray[2]);
console.log(unsortedArray.at(2)); // returns element at index 2
console.log(unsortedArray.at(-2)); // returns element 2 in from end of the array

const reversedArray = sortedArray.toReversed(); // makes a copy of the array and reverses it
console.log(reversedArray);
// sortedArray.reverse() // reverses the original array
// console.log(sortedArray)

// Section 2.1: Converting an array into a string
console.log(colors.join(" ")); // converts our array into a string with a space between each word

// Section 3: Number methods

const myNum = 3.951923470237;
console.log(myNum.toFixed(2)); // rounds to nearest X decimals and converts to string
console.log(myNum.toExponential()); // returns a string with myNum in exponential notation.

// Section 3.1: Number to String
const stringNum = myNum.toString(); // converts

// Section 4: Chaining Methods Together

const rawString = "    JavaScript is fun!    ";
// remove whitespace at the start and end, swap out "fun" for "awesome", make all upper case
const processedString = rawString
  .trim()
  .replace("fun", "awesome")
  .toUpperCase();

console.log(processedString);

// fix the words by making everything lower case
const wordsArr = ["heLLo"];

casualWordsArr = wordsArr.join(" ").toLowerCase().split(" ");

console.log(casualWordsArr);

// Bonus: Capitalize only the first letter.
// console.log(wordsArr.join(" ").charAt(0).toUpperCase()); // H
// console.log(wordsArr.join(" ").slice(1).toLowerCase()); // ello

// Take a number and round it to 2 decimals, convert it to a string, repeat it twice.

const numExample = myNum.toFixed(2).repeat(2);
console.log(numExample);

// Bonus: Rounding numbers

console.log(Math.round(123.35)); // Rounding to closest integer
console.log(Math.ceil(123.45)); // Rounding up
console.log(Math.floor(123.99)); // Rounding down
