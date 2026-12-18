// Callbacks
// A callback is a function passed into another function as an argument,
// which is then invoked inside the outer function to complete some kind of routine or action.
// in JavaScript, callbacks are used to handle asynchronous operations,
//  allowing you to execute code after a certain task has been completed.
// This is particularly useful for tasks like reading files, making HTTP requests,
//  or interacting with databases, where you don't want to block the execution of your
//  program while waiting for a response.
// Callbacks are a fundamental concept in JavaScript and are widely used in Node.js for
//  handling asynchronous operations. They allow you to define what should happen after an operation is completed,
//  enabling you to write non-blocking code that can handle multiple tasks concurrently.
const fs = require("fs");

fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) {
    console.error("error is found in this ", err);
    return;
  }
  // else

  console.log(data);
});

function person(name, callbackFn) {
  console.log(`Hello ${name}`);
  callbackFn();
}

function address() {
  console.log("india");
}

person(" om kumar dangi ", address);
