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

// Break until 13:10
