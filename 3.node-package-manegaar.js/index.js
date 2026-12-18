const lodash = require("lodash");

const names = ["om", "som", "kom", "rom", "tom"];
const capitalize = lodash.map(names, lodash.capitalize);
console.log(capitalize);
