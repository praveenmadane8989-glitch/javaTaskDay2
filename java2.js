// task 1

console.log("10" + 5)
console.log(typeof ("10" + 5))
// string

console.log(10 + true)
console.log(typeof(10 + true))
// number

console.log(false + null)
console.log(typeof (false + null))
// number

console.log("Hello" + undefined)
console.log(typeof ("Hello" + undefined))
// string

console.log([1,2] + 5)
console.log(typeof ([1,2] + 5))
// string

console.clear();

// task 2

// 1. example for STRING+NUMBER
let a = "50" + 10
console.log(a)
console.log(typeof a)

// 2. Example for Boolean + Number
let b = true + 5
console.log(b)
console.log(typeof b)

// 3. example for Array + String
let c = [1,2] + "hello"
console.log(c)
console.log(typeof c)

// 4. example for Object + Number
let d = {} + 5
console.log(d)
console.log(typeof d)

// 5. example for Null + Number
let e = null + 10
console.log(e)
console.log(typeof e)

console.clear();

// task 3

// Task 3 – Explicit Type Casting
// Convert the following into Number:
// "500"
// true
// false
// null
// "abc"
// [100]
// Print the outputs.

console.log(Number("500"))

console.log(Number(true))

console.log(Number(false))

console.log(Number(null))

console.log(Number("abc"))

console.log(Number([100]))

console.clear();

// task 4
// Check whether below values are true or false using Boolean().
// ""
// "javascript"
// 0
// 1
// null
// undefined
// []
// {}

console.log(Boolean("")) //false

console.log(Boolean("javascript")) //true

console.log(Boolean(0))//false

console.log(Boolean(1)) //true

console.log(Boolean(null))// false

console.log(Boolean(undefined)) //false

console.log(Boolean([])) // true

console.log(Boolean({})) //true 

console.clear();

// Task 5
// Take one variable:
// let mark = 45
// Condition:
// •	Above 35 → Pass 
// •	Below 35 → Fail 
// Use if else.

let mark = 45

if(mark > 35){
    console.log("Pass")
}
else{
    console.log("Fail")
}


console.clear();

//task 6

// Create a variable:
// let age = 20
// Conditions:
// •	18 and above → Eligible 
// •	Otherwise → Not Eligible 

let age = 20

if(age >= 18){
    console.log("Eligible")
}
else{
    console.log("Not Eligible")
}

console.clear();

//task 7

// Find greatest among 3 numbers using if else if.
// Example:
// let a = 50
// let b = 80
// let c = 30

let num1 = 50
let num2 = 80
let num3 = 30

if(num1 > num2 && num1 > num3){
    console.log("num1 is greatest")
}
else if(num2 > num1 && num2 > num3){
    console.log("num2 is greatest")
}
else{
    console.log("num3 is greatest")
}


console.clear();

//task 8

// Traffic Light System
// Using switch statement:
// •	red → stop 
// •	yellow → ready 
// •	green → go 

let signal = "red"

switch(signal){

    case "red":
        console.log("stop")
        break

    case "yellow":
        console.log("ready")
        break

    case "green":
        console.log("go")
        break

    default:
        console.log("invalid signal")
}



console.clear();

// task 9 
// – Login System
// Create variables:
// let username = "admin"
// let password = "1234"
// Conditions:
// •	Both correct → Login Success 
// •	Otherwise → Invalid Login 
// Use nested if.

let username = "admin"
let password = "1234"

if(username == "admin"){

    if(password == "1234"){
        console.log("Login Success")
    }
    else{
        console.log("Invalid Password")
    }

}
else{
    console.log("Invalid Login")
}


console.clear();

// task 10
// Session Finder
// Take hour value:
// let hour = 14
// Conditions:
// •	1–12 → Morning 
// •	13–15 → Afternoon 
// •	16–19 → Evening 
// •	20–24 → Night 
// Use else if.

let hour = 14

if(hour >= 1 && hour <= 12){
    console.log("Morning")
}
else if(hour >= 13 && hour <= 15){
    console.log("Afternoon")
}
else if(hour >= 16 && hour <= 19){
    console.log("Evening")
}
else if(hour >= 20 && hour <= 24){
    console.log("Night")
}
else{
    console.log("Invalid Hour")
}


console.clear();

//Bonus Task

// Predict outputs without running:

console.log(true + true) //2
console.log("5" - 2) // 3
console.log("5" + 2) // 52
console.log(null + 1) // 1 
console.log(undefined + 1) // NaN
console.log(Boolean(" ")) // true
console.log(Number(true)) // 1





