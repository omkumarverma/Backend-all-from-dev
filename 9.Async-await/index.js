// async/await is a core JavaScript feature used in both backend and frontend development. It is not exclusive to the backend.

const { error } = require("node:console");

// Where It Is Used

// • Backend (Node.js): Used for tasks like reading/writing files, querying databases (MongoDB, PostgreSQL), and handling server requests.
// • Frontend (Browser / React / Next.js): Used for fetching data from APIs (fetch()), waiting for animations, or handling user authentication.

// Why It Exists

// async/await is simply a cleaner, more readable way to write Promises (like .then() and .catch()) without nesting callbacks.

// Example (Rewriting Your Code)

// Here is how your divideFn looks using async/await instead of .then() and .catch():

function delayFn(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

async function delayedGreet(name) {
  console.log("2.ruko 2 second;");
  await delayFn(2000);
  console.log(name);
  console.log("5.me aa gaya 2 second ke bad; ");
}

// delayFn("om")
console.log("1.delayed is calling ");
delayedGreet("4.async is working properly; ");
// console.log("3.ka re  babuu");

async function division(num1, num2) {
  try {
    if (num2 == 0) throw new error("cannot preform the calculaion");
    return num1 / num2;
  } catch (error) {
    console.log(" error", error);
    return null;
  }
}
async function mainFn() {
  console.log(await division(10, 2));
  console.log(await division(10, 8));
}

mainFn();
