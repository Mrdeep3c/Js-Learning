let score = "33"

console.log(typeof score)
// console.log(typeof(score)) "Both the way are correct to check the type of variables"

let x = Number(score)
console.log(typeof x)
console.log(x)

/*
"33" => 33
"33abc" => NaN
"deep" => NaN
null => 0
undefined => NaN
*/

let num = 12
let numString = String(num) // conversion of number to string

console.log(typeof numString)
console.log(numString)

let isLoggedIn = 1
let status = "djfnkasd"

let booleanIsLoggedIn = Boolean(isLoggedIn) // converrsion of number in boolean

let booleanStatus = Boolean(status) // conversion of string in boolean

console.log(booleanIsLoggedIn) // 0 -> false; 1 -> true
console.log(booleanStatus) // "" -> false; "djfls" -> true


// ***************************OPERATIONS******************************************

let num1 = 1, num2 = 2

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 ** num2); //power
console.log(num1 / num2);
console.log(num1 % num2);
console.log(num1++);
console.log(++num1);
console.log(num1--);
console.log(--num1);

let str1 = "Hello", str2 = "Deep"
console.log(str1 + str2) 
