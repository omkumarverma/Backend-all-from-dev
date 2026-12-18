const { rejects } = require("node:assert");
const { resolve } = require("node:dns");

// example of promises in javascript
// A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// A promise can be in one of three states:
// 1. Pending: The initial state of a promise. The asynchronous operation has not completed yet.
// 2. Fulfilled: The state of a promise when the asynchronous operation has completed successfully, and the promise has a resulting value.
// 3. Rejected: The state of a promise when the asynchronous operation has failed, and the promise has a reason for the failure (usually an error).
// Promises are used to handle asynchronous operations in JavaScript, allowing you to write cleaner and more manageable code compared to traditional callback-based approaches.
// how this code work in backend
// In a backend application, promises are commonly used to handle asynchronous operations such as database queries, API requests, file I/O, and other tasks that may take some time to complete. By using promises, you can write code that is easier to read and maintain, as it allows you to chain multiple asynchronous operations together and handle errors more effectively.
// and some example of promises in backend
// Example 1: Database Query
// Example 2: API Request
// Example 3: File I/O
// Most modern JavaScript environments, including Node.js, support promises natively. You can create a promise using the Promise constructor or by using async/await syntax, which provides a more concise way to work with promises.
// in code example of promises in backend
// example of promises in backend
// in this example, we will create a simple function that simulates an asynchronous operation using promises. The function will take a number as input and return a promise that resolves after a specified delay. If the input number is negative, the promise will be rejected with an error message.
// give me some with code example of promises code
// Example: Simulating an Asynchronous Operation with Promises
// function simulateAsyncOperation(input) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (input >= 0) {
//         resolve(`Operation completed successfully with input: ${input}`);
//       } else {
//         reject(new Error("Input must be a non-negative number."));
//       }
//     }, 2000); // Simulating a 2-second delay
//   });
// Usage of the simulateAsyncOperation function
// simulateAsyncOperation(5)
//   .then((result) => {
//     console.log(result); // Output: Operation completed successfully with input: 5
//   })
//   .catch((error) => {
//     console.error(error.message); // Handle the error if input is negative
//   });

function delayFn(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

console.log("promish lecture start.");
delayFn(5000).then(() =>
  console.log("me aa gaya 3 second bad  promish resolved .."),
);
console.log("end ruko avi promis pending hai 3 second kaa wait.");

function divideFn(num1, num2) {
  return new Promise((resolve, rejects) => {
    if (num2 == 0) {
      rejects("Cannot perform calculation ");
    } else {
      resolve(num1 / num2);
    }
  });
}
// divideFn(10, 0)
// the basic use of promises and
//
divideFn(10, 0)
  .then((result) => console.log(result, "result is"))
  .catch((error) => console.log(error, "error"));

//   his code demonstrates how JavaScript Promises handle asynchronous delays and errors.

// 1. Asynchronous Delay (delayFn)

// • delayFn(3000) creates a Promise that waits 3 seconds (setTimeout) before finishing (resolve).
// • Non-blocking execution: JavaScript does not freeze while waiting. It immediately logs the "start" and "end" messages, and only runs the .then() block once the 3-second timer completes.

// 2. Success & Error Handling (divideFn)

// • divideFn(10, 0) checks if the second number is 0.
// • Rejecting (rejects): Since dividing by zero is invalid, it triggers rejects(), skipping .then() and jumping straight to .catch() to print the error message.
// • Resolving (resolve): If num2 were not 0 (e.g., divideFn(10, 2)), it would trigger resolve(5) and run .then() to print the result.

// Output Order

// 1. promish lecture start. (Immediate)
// 2. end ruko avi promis pending hai 3 second kaa wait. (Immediate)
// 3. Cannot perform calculation error (Immediate)
// 4. me aa gaya 3 second bad promish resolved .. (After 3 seconds\*);
