// Arrow functions with parameters in js
const greet = (names) => {
    console.log ("Hello " + names + " !")
}
// calling the funstion using the variable name
greet ("Alice")
greet ("Bob")


// Function 2
const myCounty = (county) => {
    console.log (`My county is ${county}!`)
}
myCounty ("Kiambu")
myCounty ("Nairobi")
myCounty ("Mombasa")
myCounty ("Nyeri")
myCounty ("Kajiado")


// Function 3
const sum = (num1, num2) => {
    let answer = num1 + num2;
    console.log (`The sum of two numbers is: ${answer}`)
}
sum (25, 100)


// subtraction
const sub = (num1, num2) => {
    let ans = num1 - num2;
    console.log (`The subtraction of two numbers is: ${ans}`)
}
sub (90, 14)


// multiplication
const product = (num1, num2) => {
    let ans = num1 * num2;
    console.log (`The product of two numbers is: ${ans}`)
}
product (8, 72)


// simple interest
const calculateSimpleinterest = (p, r, t) => {
    let ans = p * r * t;
    console.log (`The simple interest is: ${ans}`)
}
calculateSimpleinterest (20000, 0.01, 5)