// in simple words, the path module is used to work with file and directory paths in Node.js. It provides
//  several useful methods for working with file and directory paths, including path.basename(), path.dirname(),
// path.extname(), path.join(), and path.resolve(). These methods allow you to manipulate and work with file and
// directory paths in a way that is consistent across different operating systems.
// in this module we will see how to work with path module in node.js. The path module provides utilities
//  for working with file and directory paths. It is a built-in module in Node.js, so you don't need
//  to install it separately. You can use it by requiring it in your Node.js code.
// pahth module path module is used to work with file and directory paths. It provides utilities for
//  working with file and directory paths in a way that is consistent across different operating systems.
// The path module is a built-in module in Node.js, so you don't need to install it separately. You
// can use it by requiring it in your Node.js code.
// The path module provides several useful methods for working with file and directory paths, including:
// path.basename(): Returns the last portion of a path.
// path.dirname(): Returns the directory name of a path.
// path.extname(): Returns the file extension of a path.
// path.join(): Joins multiple path segments into a single path.
// path.resolve(): Resolves a sequence of paths into an absolute path.
// Example usage of the path module:
// const path = require("path");
// console.log("Directory name:", path.dirname(__filename));
// console.log("File name:", path.basename(__filename));
// console.log("File extension:", path.extname(__filename));
const fs = require("fs");
const path = require("path");
console.log(" Directory name : ", path.dirname(__filename));
console.log("File name", path.basename(__filename));
console.log("file extension ", path.extname(__filename));

// now we will see how to join the path using path.join() method
const joinPath = path.join(__dirname, "test", "file.txt");
console.log("Join path : ", joinPath);
//
//
///
//

// now we will see how to resolve the path using path.resolve() method
// when we use path.resolve() method, it will return the absolute path of the file. It will resolve the path from the current working directory.
// what is resolve method in path module? The path.resolve() method resolves a sequence of paths or path segments into an absolute path. It takes one or more path segments as arguments and returns the absolute path of the file or directory. If no arguments are provided, it returns the current working directory.
const resolvePath = path.resolve(__dirname, "test", "file.txt");
console.log("Resolve path : ", resolvePath);
//
//
//

// now we will see how to normalize the path using path.normalize() method
// The path.normalize() method normalizes a given path, resolving any '..' and '.' segments and removing any redundant separators. It returns the normalized path as a string.
// in simple words, it will remove the unnecessary parts of the path and return the correct path. For example, if we have a path like this: /test/../file.txt, it will return /file.txt. It will also convert the path to the correct format for the current operating system. For example, if we have a path like this: C:\test\file.txt, it will return C:/test/file.txt on Windows and /test/file.txt on Linux and macOS.
const normalizePath = path.normalize(__dirname + "/test/../file.txt");
console.log("Normalize path : ", normalizePath);

// const ooooo = path.join(__dirname, "ooo");

// if (!fs.existsSync(ooooo)) {
//   fs.mkdirSync(ooooo);
//   console.log(" Data Folder created");
// }
