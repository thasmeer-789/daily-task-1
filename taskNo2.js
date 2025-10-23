    //   ## Number Transformation
// You are given an array of numbers:
// const numbers = [2, 5, 8, 12];
// - Write a function that returns the *square* of a number.
// - Use this function to create a *new array of squared numbers*.
// - Create a *new array* containing only the squared numbers that are *greater than 50*.
// - Calculate the *sum of all squared numbers*.


//1
let num = [2,5,8,12];
let square = num.map(num=>num*num);
console.log(square);

let greaterThan= square.filter(num => num > 50);
console.log(greaterThan);

let sum = square.reduce((a, b) => a+b);
console.log(sum)
