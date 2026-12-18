const { error } = require("console");
const fs = require("fs");
const path = require("path");

// if you want to create a folder without using figical and uson file system
//1. creating folder using this
const datafolder = path.join(__dirname, "data");
if (!fs.existsSync(datafolder)) {
  // if file is exist or not.
  fs.mkdirSync(datafolder); // make file with mkdr .
  console.log(" Data Folder created");
}
// const dataname = path.join(__dirname, "dataname"); // we can use this also  by making the any folder name ok
// if (!fs.existsSync(dataname)) {
//   fs.mkdirSync(dataname);
//   console.log(" Data name created");
// }
//2.SYNCRONUS WAY OF CREATING FILE IN NODE JS creating file inside this using this  and add some text inside this
const filepath = path.join(datafolder, "example.txt");
fs.writeFileSync(filepath, " Hello from node js  am creating file  ");
console.log("File created successfully");

const readContantFromFile = fs.readFileSync(filepath, "utf8");
console.log("File contant ", readContantFromFile);

/// if you want add more line in the example.txt file inside this
fs.appendFileSync(filepath, "\n the file is append nice ");
console.log("Append Successfully Completed ");

//3. ASYNCRONUS  WAY OF CREATING THE FILE
///3.1 Read file ;; VERY IMPORTANT TOPIC IT IS
///3.2 append word using async function
const asyncFilePath = path.join(datafolder, "async-example.txt");
fs.writeFile(asyncFilePath, "Hello , ASYNC node js ", (error) => {
  if (error) throw error;
  console.log("Async File is created successfully ");
  //   3.1 Read file from hear the code readfile
  fs.readFile(asyncFilePath, "utf8", (error, data) => {
    if (error) throw error;
    console.log("Async file content:", data);
    // 3.2 append word using async function
    fs.appendFile(
      asyncFilePath,
      "\nAppend this async sentence in the file ooooooooooooo",
      (error, data) => {
        if (error) throw error;
        console.log("Append is successfully");
        fs.readFile(asyncFilePath, "utf8", (error, updatedDeta) => {
          if (error) throw error;
          console.log("file is reading successfully ", updatedDeta);
        });
      },
    );
  });
});
