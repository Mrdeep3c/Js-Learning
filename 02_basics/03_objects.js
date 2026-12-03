// object - Literal({}) or Constructor(Object,create)=>{singleton}

// Object literals => key and value define karte hai

const mySym = Symbol("Key1")

const myObj = {
    name: "Deepak",
    [mySym]: "newKey1", // this is how we store a symbol datatype
    age: 18,
    email: "deepak@gmail.com",
    location: "Bangluru",
    isLoggedIn: false,
    lastLogInDay: ["mon", "sat"],
    "full name": "Deepak kumar vishwakarma"
}

// console.log(myObj.name) // both case we can print the object details
// console.log(myObj["name"])

// console.log(myObj."full name") // error the only way to call this is using -> [""]
// console.log(myObj["full name"])

/* 
let understand the concept of symbol in object
interviewer said to create the symbol use inside the myObj 
*/
// console.log(myObj.mySym) // newKey1 but change the typeof it is string not a symbol

// console.log(myObj)

myObj.email = "deepak@chatgpt.com"
// Object.freeze(myObj) // to stop the changes 
myObj.email = "deepak@micro.com"
// console.log(myObj)

myObj.greeting = function(){
    console.log("hello my object")
}

myObj.greetingNew = function(){
    console.log(`hello ${this.name}`) // this 
}

console.log(myObj.greeting) // output: [Function (anonymous)] +> but you didnt call the function
console.log(myObj.greeting()) // output: hello my object
console.log(myObj.greetingNew()) // output: hello Deepak