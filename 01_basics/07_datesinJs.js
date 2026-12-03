// Dates

let myDate = new Date()

// console.log(myDate); // Output: 2026-12-03T12:14:00.600Z

// console.log(myDate.toString()); // Output: Thu Dec 03 2026 12:14:31 GMT+0000 (Coordinated Universal Time)

// console.log(myDate.toDateString()); // Output: Thu Dec 03 2026

// console.log(myDate.toISOString()); // Output: 2026-12-03T12:17:09.081Z

// console.log(myDate.toJSON()) // Output: 2026-12-03T12:19:25.425Z

// console.log(myDate.toLocaleDateString()) // Output: 12/3/2026

let myCreateDate = new Date(2024, 0, 23) // Month start from 0 to 11
console.log(myCreateDate.toDateString())

// let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now() // milisecond

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000)); //seconds

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `

newDate.toLocaleString('default', {
    weekday: "long",
    
})