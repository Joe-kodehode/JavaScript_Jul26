// Lesson 6 - Functions / Methods Recap (and introducing Math.random)

// Section 1 - Check if an array includes an item. (function, ternary, array, methods)

const shoppingList = ["milk", "soda", "bread", "cheese", "egg"];
const videoGames = [
  "palworld",
  "minecraft",
  "red dead redemption 2",
  "my little pony island adventure",
  "ghostwire",
  "cyberpunk 2077",
  "expedition 33",
];

function checkItem(item, array) {
  return `${item} is${array.includes(item) ? "" : " not"} included in the list`;
}

console.log(checkItem("soda", shoppingList));
console.log(checkItem("ghostwire", videoGames));

// 1. make it a ternary instead of if/else ✅
// 2. say the name of the item instead of the word "the item" ✅
// 3. have the ability to check other arrays, not just shoppingList ✅

// Section 2: Convert a Sentence into kebab-case (functions, methods)

function toKebabCase(string) {
  // return string.trim().split(" ").join("-");
  return string.trim().replaceAll(" ", "-");
}

console.log(toKebabCase("    Hello from the JavaScript   "));

// Section 3: Checking if a word is a palindrome (functions, methods)

// racecar // radar

function isPalindrome(word) {
  if (word.toLowerCase() === word.toLowerCase().split("").reverse().join("")) {
    return `${word} is a palindrome`;
  } else {
    return `${word} is not a palindrome`;
  }
}

// 1. "This" replaced with the actual word ✅
// 2. Swap out the if/else for a ternary
// 3. Be able to pass in a word with a captal letter ✅

// DRY - don't repeat yourself!

console.log(isPalindrome("Racecar"));
console.log(isPalindrome("banana"));
console.log(isPalindrome("radar"));

// Section 4: Shorten a string and add "..." at the end (functions, methods)

const shorten = (string, characters) => {
  if (string.length > characters) {
    return string.slice(0, characters) + "...";
  }
};

// Decide how long our string should be, when we call the function. (don't hard-code it to 20 in length!)

const myText = "This is a long sentence, probably more than 20 characters";

console.log(shorten(myText, 20));
console.log(shorten(myText, 10));

// Section 5: Introduction to Math.random()

// Math.random() is a built in JS method that gives you a random number between 0 (inclusive) and 1 (exclusive)
// 0.000000000000 - 0.9999999999999

console.log(Math.random());

// If you want a number between 0 and 9, you can multiply by 10 and use Math.floor() to round down
console.log(Math.floor(Math.random() * 10));

// If you want between 1-10
console.log(Math.floor(Math.random() * 10) + 1);

// We can use this random number to target a random element in an array

const pokemon = [
  "pikachu",
  "diglett",
  "electrode",
  "machop",
  "magikarp",
  "mew",
  "blastoise",
  "vaporeon",
  "psyduck",
  "meowth",
];

const randomIndex = Math.floor(Math.random() * 10);

console.log(`Your random pokemon is: ${pokemon[randomIndex]}`);

// Section 6: Rock, Paper, Scissors game (function, switch case, Math.random())

function rockPaperScissors(playerAnswer, aiAnswer) {
  switch (playerAnswer + aiAnswer) {
    case "rock" + "rock":
    case "paper" + "paper":
    case "scissors" + "scissors":
      return "It's a draw";
    case "rock" + "paper":
    case "paper" + "scissors":
    case "scissors" + "rock":
      return "AI wins";
    case "rock" + "scissors":
    case "paper" + "rock":
    case "scissors" + "paper":
      return "Player wins";
    default:
      return "Error!";
  }
}

const answerArray = ["rock", "paper", "scissors"];

const ranNum = Math.floor(Math.random() * 3);

const randomAnswer = answerArray[ranNum];

console.log(rockPaperScissors("paper", randomAnswer));
