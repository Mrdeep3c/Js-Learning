// const tinderUser = new Object() // constoructor -> singleton
// const tinderUser = {} // literal -> non singleton

const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser) // output: { id: '123abc', name: 'sammy', isLoggedIn: false }


//nested object
const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Deepak",
            lastname: "Vishwakarma"
        }
    }
}

// console.log(regularUser) //{ email: 'some@gmail.com', fullname: { userfullname: { firstname: 'Deepak', lastname: 'Vishwakarma' } } }
// console.log(regularUser.fullname) // { userfullname: { firstname: 'Deepak', lastname: 'Vishwakarma' } }
// console.log(regularUser.fullname.userfullname) //{ firstname: 'Deepak', lastname: 'Vishwakarma' }
// console.log(regularUser.fullname.userfullname.lastname) // Vishwakarma

//object assign for merge two or more objects

const obj1 = {1:'a', 2:'b'}
const obj2 = {3:'a', 4:'b'}

// const obj3 = {obj1, obj2} // output: nested object not merge object
// console.log(obj3) // { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }

// const obj3 = Object.assign(obj1, obj2) //merge the objects
// console.log(obj3) //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

// we can we spread function as well
const obj3 = {...obj1, ...obj2}
console.log(obj3) //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }