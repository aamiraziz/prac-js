// let and const

// Arrow function

// function sayName(myName) {
//     console.log(myName)
// }

// let sayName = (myName) => {
//     console.log(myName)
// } 

// let sayName = (myName) => {
//     return myName
// } 

//  OR


let sayName = (myName) => myName

// OR we can write wihout paranthesis if obnly one parameter

let double = num => num*2

console.log(sayName("Aamir Aziz"))
console.log(double(2))





// ----------------------------------------------

// Import and Export OR Modules in ES6

// import { hello, data as da } from './sell.js'

// hello()
// // console.log(data)
// console.log(da)

// OR

import * as bundle from './sell.js'

bundle.hello()
console.log(bundle.data)

// Now Export default

// import person from './customer.js'

// console.log(person)

// OR

import ps from './customer.js'

console.log(ps)




// ----------------------------------------------

// OOP concept, classes and objects

class Customer{

    constructor(n) {
        this.name = n
    }

    age = 29

    buy = () => {
        console.log(`Hello ${this.name}`)
    }
}

// Inheritence

class GuestCustomer extends Customer {
    hello() {
        console.log('Hello')
    }
}

let customer1 = new Customer("Nawaz")
let customer2 = new GuestCustomer("Rana")

customer1.buy()
customer2.buy()
customer2.hello()

console.log(customer1)
console.log(customer2)





// ----------------------------------------------

// Spread and Rest Operator (...)

// Spread operator Array Example

let list = ["Honda", "Toyota", "Suzuki"]
let newList = [...list, "BYD"]
console.log(newList)


newList = ["Nissan", ...list]
console.log(newList)

// Spread Operator Class Example

let student = {

    name : "Rasheed",
    age : 70

}

let newStudent = {

    ...student,
    address : "Rawalpindi"

}

console.log(student)
console.log(newStudent)

// Rest operator when used in function argument (...)

function myNumbers (a, b, c) {
    console.log(a, b, c)
}

myNumbers(1,3,5)

function myNumbersRest( ...all ) {
    console.log(all)
}

// Now i can change the number of arguments in myNumbersRest function
myNumbersRest(1, 2, 3)




// ----------------------------------------------

// Destructuring

// Array Destructuring

// list is defined above 
// This is normal way to print any value of array
console.log (list[0])
console.log (list[1])
console.log (list[2])

// Destructuring
// In destructuring we give every value of array a variable name

let [car1, car2, car3] = list

console.log ("Destructuring output")

console.log(car1)
console.log(car2)
console.log(car3)

let [var1, var2] = list

console.log("vars output")

console.log(var1)
console.log(var2)

let [v1, ,v2] = list

console.log("Vehicles list")
console.log(v1)
console.log(v2)

// Object destructring

const emplyoee = {

    name: "Ali",
    age: 30
}

// normal way to access the attributes

console.log(emplyoee.name)
console.log(emplyoee.age)

// Destructuring way

let {eName} = emplyoee

console.log(eName)
// console.log(eAge)

 


// ----------------------------------------------

// Reference (array, Object) and Premitive (string, number) Type

// Premitive Type

let num1 = 100

let num2 = num1

console.log(num1)
console.log(num2)

num2 = 40

console.log(num1)
console.log(num2)

// Reference Type with objects

let animal = {

    type: "dog"

}

let animal2 = animal

console.log(animal)
console.log(animal2)

animal2.type = "cat"

console.log(animal)
console.log(animal2)

// To copy object into another use spread operator

animal2 = {
    ...animal
}

animal.type = "Monkey"
animal2.type = "Donkey"

console.log(animal)
console.log(animal2)

// Reference Type with Arrays Map and Filter functions

// Map function

let arr1 = [1,3,5,6]

let arr2 = arr1.map(x => x*2) // This will double the every element of arr1

console.log(arr1)
console.log(arr2)

arr2 = arr1.filter(x => x%2 == 0) // We need to write an if statement here

console.log(arr1)
console.log(arr2)
