"use strict";

// =======================
// Scoping & Hoisting
// =======================

function functionOne() {
    {
        // let y = 4884;
        // const x = 288;
        // var z = 34;
        // console.log(x, y, z)
    }
    console.log(z) // 11 → because `var z = 11` was declared earlier (function/global scope)
}
var z = 11;
functionOne();


// =======================
// Loops
// =======================

// for loop
for (let i = 1; i <= 3; i++) {   // shortened to 3 for demo
    console.log("Rohan"); // Rohan (3 times) ... up to 400
}

// do...while loop
let j = 401;
do {
    console.log("Rohan"); // Rohan (once, because condition fails after first run)
    j++;
} while (j <= 400);


// =======================
// Functions
// =======================

// simple function
function funcOne() {
    console.log("first case");
}
funcOne(); 
// Output: first case

// parameterized + return
function add(a, b) {
    console.log(a + b); // 35
    return a - b;       // -11
}
let ret = add(12, 23);
console.log(ret); 
// Output: 35
// Output: -11

// without parameter, but passing argument
function funcTwo() {
    console.log("second case");
}
funcTwo(12, 23); 
// Output: second case (extra arguments ignored)

// with parameter, but no argument passed
function funcTwo_One(a, b) {
    console.log(a, b); // undefined undefined
}
funcTwo_One(); 
// Output: undefined undefined

// impure function (depends on external variable)
let x = 0;
function funcThree() {
    console.log(x++);
}
funcThree(); // Output: 0 same iput -- diffrent output - impure
funcThree(); // Output: 1

// pure function (output only depends on input)
function funcFour(x) {
    console.log("Rohan", x);
}
funcFour(12); // Output: Rohan 12 same input -- same output - pure
funcFour(12); // Output: Rohan 12

// anonymous function
let funcFive = function () {
    console.log("Anonymous Function");
};
funcFive(); 
// Output: Anonymous Function

// IIFE - Immediately Invoked Function Expression
(function () {
    console.log("I am IIFE");
})(); 
// Output: I am IIFE
