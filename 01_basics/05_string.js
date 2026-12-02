const name = "Deepak"
const age = 18

// console.log(name +" "+ age + " value.");

console.log(`I'm ${name}, and I'm ${age} years old`)

const gameName = new String('hitesh-hc-com')

console.log(gameName[0])
console.log(gameName.__proto__)

console.log(gameName.length)

console.log(gameName.toUpperCase())
console.log(gameName.toLowerCase())

console.log(gameName.charAt(4));
console.log(gameName.indexOf('c'));

console.log(gameName.substring(0, 4))

console.log(gameName.slice(-8, -3))

const newString1 = "   Deepak    "
console.log(newString1)
console.log(newString1.trim())
console.log(newString1.trimEnd())
console.log(newString1.trimStart())

const url = "https/githut.com/20%/mrdeep3c"

console.log(url.replace('20%', "D"))
console.log(url.replace('/', '_'))

console.log(url.includes('git'))

console.log(url.split('/'));
