const fs = require("fs");
const myData = fs.readFileSync("./data.csv", "utf-8");
console.log(myData);
