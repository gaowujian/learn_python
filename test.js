let a = null;
console.log("a=", a);

let test = "hello";
console.log("test=", test.slice(1, 3));
console.log("test=", test.slice(1));
console.log("test=", test.slice(0, 1));

console.log(test.toUpperCase());
console.log(test.toLowerCase());

console.log(test.split("").reverse().join(""));

console.log(test.padStart(10, "0"));
console.log(test.padEnd(10, "0"));
