function sayMyName(){
    console.log("Deepak")
}

// sayMyName()

// function addTwoNum(num1, num2){
//     console.log(num1 + num2)
// }

// addTwoNum(3, 4)

function addTwoNum(num1, num2){
    // console.log(num1 + num2)
    return num1 + num2
}

const result = addTwoNum(3, 4)

// console.log("Result: ", result)

function userLogin(username = "sam"){
    if(username == undefined){
        console.log("Please enter a name.")
        return
    }
    return `${username} just logged in`
}


// console.log(userLogin("deepak"))
// console.log(userLogin()) // what if without arguments : "undefined" just logged in


// what if in function parameter we define a parameter but too many arguments pass 

// function calculateCartPrice(num){
//     return num
// }

function calculateCartPrice(...num){  // ... +> rest
    return num
}

// console.log(calculateCartPrice(200, 300, 400, 4000, 890)) // output: 200 (num) \\ [ 200, 300, 400, 4000, 890 ] (...num)


//how we use object in function
const user = { 
    name: "Deepak",
    price: 200
}

function handleObject(anyObject){
    // console.log(`username is ${anyObject.name} and price is ${anyObject.price}`)
}

// handleObject(user) // 1 way of passing an object agrugemt 
handleObject({
    name: "deep",
    price: 340
})


// passing argument as Array

const arr = [1, 2, 3, 4, 5]

function returnArrValue(getArr){
    return getArr[2];
}

console.log(returnArrValue(arr))
console.log(returnArrValue([100,200,300,400,500]))