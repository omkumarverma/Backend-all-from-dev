console.log(" node module wraapper demo ");

console.log("__filename", __filename);
console.log("__dirname", __dirname);

module.exports.greet = function (name) {
  console.log("hello ${name}");
};
