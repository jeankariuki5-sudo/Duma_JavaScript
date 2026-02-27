let distance = 1001;
if (distance < 0) {
    console.log ("No payment")
}
else if (distance >= 0 && distance <= 100) {
    console.log ("Pay 5 USD")
}
else if (distance > 100 && distance <= 500) {
    console.log ("Pay 10 USD")
}
else if (distance > 500 && distance <= 1000) {
    console.log ("Pay 20 USD")
}
else {
    console.log ("Pay 40 USD")
 }



let income = 100000;
if (income < 0) {
    console.log ("Invalid entry")
}
else if (income >= 0 && income < 6000) {
    console.log ("Contribute ksh.150.00")
}
else if (income >= 6000 && income < 8000) {
    console.log ("Contribute ksh.300.00")
}
else if (income >= 8000 && income < 12000) {
    console.log ("Contribute ksh.400.00")
}
else if (income >= 12000 && income < 15000) {
    console.log ("Contribute ksh.500.00")
}
else if (income >= 15000 && income < 20000) {
    console.log ("Contribute ksh.600.00")
}
else if (income >= 20000 && income < 25000) {
  console.log ("Contribute ksh.750.00")
}
else if (income >= 25000 && income < 30000) {
  console.log ("Contribute ksh.850.00")
}
else if (income >= 30000 && income < 50000) {
  console.log ("Contribute ksh.1000.00")
}
else if (income >= 50000 && income < 10000) {
    console.log ("Contibute ksh.1500.00")
}
else {
    console.log ("Contribute ksh.2000.00")
}



// marks
let marks = -76;
if (marks >= 0 && marks <=30) {
    console.log ("Fail")
}
else if (marks > 30 && marks <= 50) {
    console.log ("Below Average")
}
else if (marks > 50 && marks <= 70) {
    console.log ("Average")
}
else if (marks > 70 && marks <= 90) {
    console.log ("Above Average")
}
else if (marks > 90 && marks <= 100) {
    console.log ("Excellent")
}
else {
    console.log ("Invalid Marks")
}



// age data
let age = 60;
if (age < 0){
    console.log("Invalid Age")
}
else if (age >= 0 && age < 13) {
    console.log("Child")
}
else if (age >= 13 && age < 20) {
    console.log ("Teenager")
}
else if (age >= 20 && age <= 60) {
    console.log ("Adult")
}
else {
    console.log ("Senior")
}