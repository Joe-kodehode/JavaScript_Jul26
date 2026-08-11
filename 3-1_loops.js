// Loops

// A loop is a way to repeat code without writing it multiple times.

// Section 1: Why we use loops.

const names = ["Tom", "Eric", "Jessica"];

console.log(`Hei ${names[0]}`);
console.log(`Hei ${names[1]}`);
console.log(`Hei ${names[2]}`);

// DRY - Don't repeat yourself!

// Section 1: The 'for loop'

// Where does the loop begin?
// When does the loop end?
// What changes each loop?

for (let i = 0; i < 3; i++) {
  console.log(`Hei ${names[i]}`);
}

const fruits = ["Apple", "Banana", "Cherry", "Orange", "Kiwi"];

for (let i = fruits.length - 1; i >= 0; i -= 3) {
  console.log(fruits[i]);
}

// Section 3: Combine Loops with Functions and Methods

// Create a function with a loop inside to greet all the names in an array.

const people = ["alice", "BOB", "charlie    ", "    deBbY   "];
const people2 = ["HenRY", "KeviN   ", "thoMAS   "];

function cleanAndGreet(messyArray) {
  for (let i = 0; i < messyArray.length; i++) {
    console.log(messyArray[i].trim().toLowerCase());
  }
}

cleanAndGreet(people);
cleanAndGreet(people2);

// Create a function with a loop to combine elements in an array to be a string. (Making our own .join())

function makeSentence(wordsArray) {
  let sentence = "Loops are really useful";

  for (let i = 0; i < wordsArray.length; i++) {
    sentence += wordsArray[i];
    if (i < wordsArray.length - 1) {
      sentence += " ";
    }
  }

  return sentence;
}

const array = ["Loops", "are", "really", "useful"];
console.log(makeSentence(array));
console.log(array.join(" "));

// Section 5: The 'for of' loop

// a for of loop, loops over an array from start to finish and stores a different element each loop.

const colors = ["red", "green", "blue"];

for (let color of colors) {
  console.log(color);
}

// A 'for of' loop, follows the standard rules of a for loop, starting from the beginning, ending at the end and incementing by 1 each loop. We can only change these options in a for loop, not in a 'for of' loop.
// for (let i = 0; i < colors.length; i++) {
//   console.log(colors[i]);
// }

// Section 5: The 'while' loop

// We can use a while loop when we don't know how many times a loop should run.

let count = 1;

while (count <= 5) {
  console.log(count);
  count++;
}

// Guessing game using while loop and math.random

const secretNum = Math.floor(Math.random() * 10) + 1;

console.log(secretNum);

let guess = 0;

while (guess !== secretNum) {
  guess++;
  console.log(guess);
  if (guess === secretNum) {
    console.log(`You guessed correctly! The number was: ${secretNum}`);
  }
}

// Section 6: Create an array of random numbers using a loop.

function makeRandomArray(length, max) {
  const result = [];

  for (let i = 0; i < length; i++) {
    const rand = Math.floor(Math.random() * max) + 1;
    result.push(rand);
  }

  return result;
}

console.log(makeRandomArray(100, 50)); // a number between 1-50
console.log(makeRandomArray(5, 1000)); // a number between 1-1000

const randomNumArray = makeRandomArray(10, 1000);
console.log(randomNumArray);

// Section 7: Finding the biggest number in the array

function findBiggest(numbersArray) {
  let biggest = 0;

  for (let num of numbersArray) {
    if (num > biggest) {
      biggest = num;
    }
  }

  return `The biggest number was: ${biggest}`;
}

console.log(findBiggest(randomNumArray));

// Section 8: Break and Continue

const moreNames = [
  "Tom",
  "Eric",
  "Jessica",
  "Scott",
  "Anna",
  "Carl",
  "Elisabeth",
  "Benny",
  "Oliver",
  "Andy",
  "Jenny",
  "Ashley",
  "Erin",
  "Patrick",
];

// Continue jumps to the next loop.
for (let name of moreNames) {
  if (name === "Andy") {
    continue;
  }
  console.log(name);
}

// Break completely stops the loop.
for (let name of moreNames) {
  if (name === "Ashley") {
    break;
  }
  console.log(name);
}
