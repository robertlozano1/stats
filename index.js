/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the length of the array
 */
function getLength(numbers) {
  // numbers.length returns the number of elements in the array (e.g. 10, 20, 30 = You have given 3 numbers.)
  return numbers.length;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = You have given 5 numbers.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the sum of the numbers
 */
function getSum(numbers) {
  //let total = 0; starts the sum at zero.
  let total = 0;

  // This loop: let i = 0; Starts a counter variable i at 0 (position 0).This is the “index” pointing to each item in the array.
  //i < numbers.length; Keeps the loop running as long as "i" is less than the total number of items in numbers. When "i" reaches the length, the loop stops.
  //i++ After each loop pass, increase "i" by 1, so it points to the next item.

  for (let i = 0; i < numbers.length; i++) {
    // total = total + numbers[i]; adds the number at position i to total.
    total = total + numbers[i];
  }

  // return total; retrives total sum once each number has been visited
  return total;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The sum of your numbers is 1418.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the mean of the numbers
 */
function getMean(numbers) {
  //let sum = 0; starting with zero, then adds up all numbers in list (array)
  let sum = 0;

  //for loops through each number and adds to sum
  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
  }

  //mean is avg of numbers, which are added up as the sum and divided by how many numbers there are
  let mean = sum / numbers.length;
  return mean;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The mean of your numbers is 283.6.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the smallest of the numbers
 */
function getMin(numbers) {
  // Start with the first number
  let smallest = numbers[0];

  // Go through each number in the array
  for (let i = 1; i < numbers.length; i++) {
    // If the current number is smaller than the smallest so far
    if (numbers[i] < smallest) {
      // Update smallest
      smallest = numbers[i];
    }
  }
  // Give back the smallest number found
  return smallest;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The smallest of your numbers is -15.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the largest of the numbers
 */
function getMax(numbers) {
  // Assume the first number is the biggest
  let largest = numbers[0];

  // Go through the rest of the numbers
  for (let i = 1; i < numbers.length; i++) {
    // If we find a number bigger than the current largest, update it
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }

  // Return the biggest number we found
  return largest;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The largest of your numbers is 975.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number} the range of the numbers (max - min)
 */
function getRange(numbers) {
  // Start by assuming the first number is both the smallest and largest
  let max = numbers[0];
  let min = numbers[0];

  // Loop through the array to find actual max and min
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i]; // update max if current number is larger
    }
    if (numbers[i] < min) {
      min = numbers[i]; // update min if current number is smaller
    }
  }

  // The range is the difference between max and min
  return max - min;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The range of your numbers is 990.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number[]} the even numbers in the array
 */
function getEvens(numbers) {
  // Create an empty array to hold the even numbers
  let evens = [];

  // Loop through each number in the array
  for (let i = 0; i < numbers.length; i++) {
    // Check if the number is even
    if (numbers[i] % 2 === 0) {
      evens.push(numbers[i]); // Add it to the evens array
    }
  }

  // Return the array of even numbers
  return evens;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The even numbers you gave are 28,30,400.
}

/**
 * @param {number[]} numbers an array of integers
 * @returns {number[]} the odd numbers in the array
 */
function getOdds(numbers) {
  // Create an empty array to hold the odd numbers
  let odds = [];

  // Loop through each number in the input array
  for (let i = 0; i < numbers.length; i++) {
    // Check if the number is odd (remainder of 1 when divided by 2)
    if (numbers[i] % 2 !== 0) {
      odds.push(numbers[i]); // Add it to the odds array
    }
  }

  // Return the array containing all odd numbers
  return odds;

  // ==== RESULTS ====
  // 28,-15,30,975,400 = The odd numbers you gave are -15,975.
}

// === READ BUT DO NOT EDIT THE CODE BELOW ===

/**
 * @param {string} commaSeparatedNumbers
 * @returns {number[]} the string converted into an array of numbers
 */
function convertStringToNumbers(commaSeparatedNumbers) {
  // Split the string of numbers into an array of strings.
  const strings = commaSeparatedNumbers.split(",");

  // Convert the array of strings into an array of numbers
  const numbers = [];
  for (const s of strings) {
    const number = parseInt(s);
    numbers.push(number);
  }
  return numbers;
}

/**
 * Prints some descriptive statistics about the provided numbers.
 * @param {number[]} numbers
 */
function describeNumbers(numbers) {
  console.log(numbers);
  console.log(`You have given ${getLength(numbers)} numbers.`);
  console.log(`The sum of your numbers is ${getSum(numbers)}.`);
  console.log(`The mean of your numbers is ${getMean(numbers)}.`);
  console.log(`The smallest of your numbers is ${getMin(numbers)}.`);
  console.log(`The largest of your numbers is ${getMax(numbers)}.`);
  console.log(`The range of your numbers is ${getRange(numbers)}.`);
  console.log(`The even numbers you gave are ${getEvens(numbers)}.`);
  console.log(`The odd numbers you gave are ${getOdds(numbers)}.`);
}

const userInputString = prompt(
  "Please enter some integers separated by commas.",
  "28,-15,30,975,400"
);
const numbers = convertStringToNumbers(userInputString);
describeNumbers(numbers);
