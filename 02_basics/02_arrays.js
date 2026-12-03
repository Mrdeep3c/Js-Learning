const marvel = ["thor", "ironman", "spiderman"]
const dc = ["superman", "flash", "batman"]

// marvel.push(dc) //it push the dc array as a element means arr inside arr 

// console.log(marvel) // [ 'thor', 'ironman', 'spiderman', [ 'superman', 'flash', 'batman' ] ]
// console.log(marvel[3]) // [ 'superman', 'flash', 'batman' ]
// console.log(marvel[3][1]) // flash


const allHero = marvel.concat(dc) // make a new arr it couldnt change the original arr that why we stone into new Arr

// console.log(allHero) //[ 'thor', 'ironman', 'spiderman', 'superman', 'flash', 'batman' ] merge both the arr.

// spread (...)

const all_hero = [...marvel, ...dc]

// console.log(all_hero) //[ 'thor', 'ironman', 'spiderman', 'superman', 'flash', 'batman' ] 

const another_arr = [1, 2, 3, [4, 5], 6, [7, 8, [9, 0]]]

const real_another_arr = another_arr.flat(Infinity)

// console.log(real_another_arr) // [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]

// console.log(Array.isArray("Deepak"))
// console.log(Array.from("Deepak"))

// console.log(Array.from({name: "Deepak"})) // we have to assign key or value []

let s1 = 100, s2 = 200, s3 = 300

console.log(Array.of(s1, s2, s3))