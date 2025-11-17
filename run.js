const { isAnagram } = require("./isAnagram");

console.log(isAnagram("listen", "silent"));                  // true
console.log(isAnagram("Listen", "silent"));                  // false
console.log(isAnagram("Listen", "silent", { ignoreCase: true })); // true
console.log(isAnagram("a b", "ab", { ignoreWhitespace: true })); // true

