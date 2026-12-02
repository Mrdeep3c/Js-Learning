const accountId = 12345; //we can't change the value
let accountEmail = "deepak@gmail.com" //we can change the value
var accountPassword = "121212" // we can change the value
accountCity = "Singrauli" // without datatype js understand but this is not a good way
let accountState // undefined variable

//accountId = 12346 // "typeError cuz accountId is a const type variable"

accountEmail = "Deep@gmail.com"
accountPassword = "12321"
accountCity = "Bangluru"

console.log(accountId);

/*
We dont want to use console log for every variables 
so, we use console table 
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
Prefer not to use var
because of issue in block scope and funcitonal scope 
*/