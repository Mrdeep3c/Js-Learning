const num = 600
// console.log(num);

const balance = new Number(100)
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

const otherNum = 123.84235455

// console.log(otherNum.toPrecision(5));

const rupee = 100000000
// console.log(rupee.toLocaleString('en-IN'))


/****************************************************Math*******************************************************/

// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.round(4.5));
// console.log(Math.ceil(3.6));
// console.log(Math.floor(4.9));
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 3, 6, 8));

console.log(Math.random()) //generate random number between 0 to 1
console.log((Math.random()*10)+1) // multiply by 10 for 0 to 9 and add 1 for 1 to 10

const min = 10, max = 20 // for particular range 

console.log((Math.random()*(max - min + 1) + min))