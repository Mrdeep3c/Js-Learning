console.log(1 == 2);
console.log(1 != 2);
console.log(1 === 2); //strict equality
console.log(1 > 2);
console.log(1 < 2);
console.log(1 >= 2);
console.log(1 <= 2);

// different datatype 
console.log("1" > 2);
console.log(1 > "2");

// with null
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

//with undefined "always false"
console.log(undefined > 0);
console.log(undefined == 0);
console.log(undefined >= 0);

// === strict comparision

console.log("1" === 1); // false => datatype different
console.log(1 === 1); // true => same datatype