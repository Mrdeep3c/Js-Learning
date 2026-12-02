// Primitive
// 7 type : number, string, boolean, null, undefined, symbol, Bigint

const score = 100
const scoreValue = 100.3

const name = "Deepak"

const status = true

const outSideTemp = null

let userEmail;

let id = Symbol("123") // uniqueness
let anotherId = Symbol("123")

// console.log(id === anotherId)

let anotherNum = 122343458375647385773857783657n

/****************************************************************************************************************/

// Refernce (Non-primitive) 
// Array, Object, Function

let arr1 = [1,2,3,4,5,6]
let arr2 = ['a', 'b', 'c']
let arr3 = ["deepak", "Kuldeep", "aviral", "adi"]

let myObj = {
    name: "Deepak",
    age: 18,
    gender: "male"
}

let myFunction = function(){
    console.log("Hello World!")
}

console.log(myFunction);
