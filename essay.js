/*
1.forEach is an array method helping us loop through the array's elements and execute a function to each one of them
for...of is a form of for loop used to loop through arrays, strings or any iterable variable.
*Usage wise
for...of is just a regular loop so you have more flexible handle for the condition and one can use break and continue. So one use it if you need to handle the loop condition, and it's usable even if the variable is not array
forEach is array method so it's strictly used for arrays, and it will always iterate through each element non-stop. So one use it for very simple and fast loop through array.


2.Temporal dead zone is trying to access variable before it's declaration which throws an error like "ReferenceError" in case of modern Js declarations(let,const) or "undefined" in case of (var)
Hoisting is the solution for TDZ by declaring all variable or function at the top of scope.
*ex TDZ
()=>{
console.log(x); ReferenceError
let x = 5
console.log(y); undefined
var y = 10
}
*ex Hoisting
()=>{
let x = 5
console.log(x); 5
var y = 10
console.log(y); 10
}


3. == is  "is equal" which check and compare values only,while === "is strictly equal" which compare not only values but typeof too.
*ex: 1 == "1" is true  | 1 === "1" is false

4.in try-catch statements JavaScript runs the code in try braces and if any line throws an error then come the catch it takes that error msg and you mostly gonna log it just the check what's wrong and deal with it.
it's important in async op cuz most async function returned values is a dependence for other function or variables and the code can't execute probably without the async being done first, with that said if the async function throw an error or anything went wrong we can log it and handle it after.


5. The difference between conversion and coercion is the conversion is something user do to change the type of variable completely handling it manually on the other hand coercion is what JavaScript do to make operation on variable viable like ('5'*5) which is a string multiplied by a number thus JavaScript change the type of the string to match the operation (*) and make it possible.

*/