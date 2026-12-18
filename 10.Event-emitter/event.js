const EventEmitter = require("events");
const myFirstEmitter = new EventEmitter();

// regester a event listner
myFirstEmitter.on("greet", (name) => {
  console.log(`hello ${name}`);
});

myFirstEmitter.emit("greet", "omkumar");
