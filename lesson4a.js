// functions with parameters
function greet (name) {
    console.log ("Hello " + name + " !")
}
// calling the function with arguments
greet ("Alice")
greet ("Jane")


function myCounty (county) {
    console.log ("My county is " + county + " !")
}
myCounty("Nairobi")
myCounty("Kiambu")
myCounty("Nyeri")
myCounty("Kajiado")
myCounty("Mombasa")



// add
function sum (a, b) {
    ans = a + b;
    console.log (`The sum of two numbers is: ${ans}`)
}
sum (2, 4)


// Subtraction
function sub (a, b) {
    ans = a - b;
    console.log (`The subtraction of two numbers is: ${ans}`)
}
sub (12, 3)


// multiplication
function product (a, b) {
    ans = a * b;
    console.log (`The product of two numbers is: ${ans}`)
}
product (9, 4)


// Simple interest
function interest (p, r, t) {
    ans = p *r *t;
    console.log (`The simple interest is: ${ans}`)
}
interest(10000, 0.12, 4)


// Area of a circle
function areaCircle (r) {
    pi = 3.142;
    ans = pi * r**2;
    console.log (`The area of a cirle is: ${ans}`)
}
areaCircle (7)


// Area of a triangle
function areaTriangle (b, h) {
    ans = 1/2 * b * h;
    console.log (`The area of a triangle is; ${ans}`)
}
areaTriangle (6, 16)

// BMI
function bmi (w, h) {
    ans = w/h**2
    console.log (`The BMI is: ${ans}`)
}
bmi(74, 1.62)