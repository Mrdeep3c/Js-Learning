//Arrays

const myArr = [0, 1, 2, 3, 4, 5]
const myHeros = ["Deep", "kuldeep", "aviral"]

const myArr2 = new Array(1,2,3,4,5)

// console.log(myArr2[2]);

// Array Methods

// myArr.push(6)
// myArr.push(7)

// myArr.pop()


// myArr.unshift(9) // add element in starting point
// myArr.shift() // remove element from starting

// console.log(myArr.includes(9)) // checking the element present or not
// console.log(myArr.indexOf(3)) // index of particular element


const newArr = myArr.join() // making a string of arrays elements

// console.log(newArr);
// console.log(typeof newArr);

// "slice" and "splice" Important for interview

console.log("A : ", myArr)

const myn1 = myArr.slice(1,4) // Slice : does not change the original array
console.log("slice: ", myn1)
console.log("original: ", myArr)

const myn2 = myArr.splice(1,4) // Splice : it change the original array, it removes all the element from 1 to 4 including
console.log("Splice: ", myn2)
console.log("original: ", myArr)