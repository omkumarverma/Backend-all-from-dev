const Eventemitter = require("events");

class MyCustomeEmitter extends Eventemitter {
  constructor() {
    super();
    this.greeting = "hello";
  }
  /// method
  greet(name) {
    /// emi
    this.emit("greeting", `${this.greeting},${name}`);
  }
}

const myCustomEmitter = new MyCustomeEmitter();
MyCustomeEmitter.on("greeting", (input) => {
  console.log(`greeting event`, input);
});

myCustomEmitter.greet("ommmmmmmmmmmmmmmr");
