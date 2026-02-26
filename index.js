//Section 1: console.log & Comments
/**
 * 1.Write a line of JavaScript that prints “Hello
JavaScript World” to the console.
 */
console.log("Hello JavaScript World");
/**
 * 2.Write a single-line comment and a multi-line
comment explaining your code.
 */
//I made a solo comment here via //
/*
Here I created a multi-line comment
 and I can write whatever
I want
*/
/**
 * Write code that logs your name, age, and country in
one line.
 */
console.log("my name is amer , I am 23 years old and I live in Nablus");
/**What will be printed by this code?
 * 5.console.log("5" + 5);
 */
console.log("5"+5);
/**
 * 6. Predict and test the output:
 * 7.console.log(10 + 20 + "30"); */
console.log(10 + 20 + "30");
//Section 2: var, let, const
/**
 * 6. Declare a variable x using var and assign it a value
 * of 5. Then redeclare it with a new value of 10 and
 * log the result.
 */
var x=5;

x=10;

console.log("x = " + x);
/**
 * 7.Try the same operation using let instead of var.
What happens?
 */
let y = 5;
y = 10;

console.log("y = " + y);
/**
 * Create a constant PI with the value 3.14. Try
changing its value and see the error.
 */
const PI = 3.14;
// PI = 3.14159; // This will cause an error because PI is a constant

console.log("PI = " + PI);
/**
 * Write a code snippet showing the difference
 * between global scope and block scope using var
 * and let
 */
var globalVar = "I am a global var";
let globalLet = "I am  a global let";
console.log(globalVar);
console.log(globalLet);
if (true) {
    var blockVar = "I am a block var";
    let blockLet = "I am a block let";
    console.log(blockVar);
    console.log(blockLet);
}
console.log(blockVar); // This will work because blockVar is function-scoped
// console.log(blockLet); // This will cause an error because blockLet is block-scoped
//10 Which of these will throw an error?
const city = "Paris";
//city = "London";  This will throw an error because city is a constant


//Section 3: Data Types 

/**
 * Declare five variables of types: number, string,
 * boolean, undefined, and null.
 * Write a console.log() that prints the type of
each variable using typeof.
Predict and check the output:
console.log(typeof null);
 */
number=5;
console.log(typeof(number)); // This will print "number" because the variable "number" is of type number
stringVar="Hello";
console.log(typeof(stringVar)); // This will print "string" because the variable "stringVar" is now of type string
booleanVar=true;
console.log(typeof(booleanVar)); // This will print "boolean" because the variable "booleanVar" is of type boolean
nullVar=null;
console.log(typeof(nullVar)); // This will print "object" because in JavaScript, the type of null is considered an object (this is a quirk of the language)
undefinedVar=undefined;
console.log(typeof undefinedVar); // This will print "undefined" because the variable "undefinedVar" is of type undefined
console.log(typeof null); // This will print "object" because in JavaScript, the type of null is considered an object (this is a quirk of the language)
/**
 * Create an array called colors with three string
values and print the second color.
 */
listOfColors = ["red", "green", "blue"];
console.log(listOfColors[1]);


/**
 * Create an object person with keys: name, age,
and job. Log both the object and one of its
properties.
 */
const person = {
    name: "Amer",
    age: 23,
    job: "Engineer"
};
console.log(person);
console.log(person.name);

//Section 4: Arithmetic Operators
/**
 * Write code that calculates and logs the result
of (15 + 3) * 2 - 8 / 4.
 */
let result = (15+3)*2-8/4;
console.log(result); // This will print the result of the expression


/**
 * . Use % (modulus) to check if a number is even
or odd.
 */
let numberOne =10;
if(numberOne % 2 === 0){
    console.log(numberOne + " is even");
}else{
    console.log(numberOne + " is odd");
}


/**
 * Write a short program that takes two numbers
a and b and prints their sum, difference, and
product.
 */
a=5;
b=10;
z = a + b; // This is equivalent to a = a + b
console.log(z); // This will print 15
z= a - b; // This is equivalent to a = a - b
console.log(z);
z = a * b; // This is equivalent to a = a * b
console.log(z);
/**
 * Predict the output:
 * console.log(5 + 10 * 2);
 */
console.log(5 + 10 * 2); // This will print 25 because multiplication has higher precedence than addition, so 10 * 2 is evaluated first, resulting in 20, and then 5 is added to it, giving a final result of 25

/**
 * Increment a variable by 1 in three different
 * ways.
 */
x=5;
x++; // This is equivalent to x = x + 1
console.log(x);
x=5;
x+=1; // This is equivalent to x = x + 1
console.log(x);
x=5;
x=x+1; // This is equivalent to x = x + 1
console.log(x);

//Section 5: Assignment Operators
/**
 * Write code that uses +=, -=,
*=
, /=, and %= on a
variable num = 10.
 */
num = 10;
num += 5; // This is equivalent to num = num + 5
console.log(num);
num -= 3; // This is equivalent to num = num - 3
console.log(num);
num *= 4;
console.log(num);
num /= 2;
console.log(num);
num %= 3;
console.log(num);
//22. What is the final value of x?
let x = 5;
x += 10;
x -= 3;
x *= 2;
console.log(x); // This will print 24 because the operations are performed in the order they are written:
// 1. x += 10; // x becomes 15
// 2. x -= 3;  // x becomes 12
// 3. x *= 2;  // x becomes 24

//23. Show how to concatenate two strings using the+= operator.
let str1 = "Hello, ";
let str2 = "world!";
str1 += str2; // This is equivalent to str1 = str1 + str2
console.log(str1); // This will print "Hello, world!"
//23. Show how to concatenate two strings using the **= operator.

let num=5;
num **= 2; // This is equivalent to num = num ** 2
console.log(num); // This will print 25 because 5 raised to the power of 2 is 25

//Section 6: Comparison Operators
//What’s the difference between == and ===? Show it using an example.
// The == operator compares values for equality and performs type coercion if necessary, while the === operator compares both value and type for strict equality without performing type coercion.
let a = 5;
let b = "5";

console.log(a == b); // This will print true because == compares values and performs type coercion
console.log(a === b); // This will print false because === compares both value and type, and here a is a number while b is a string

c=50;
if(c >10 && c <50){
    console.log("c is between 10 and 50");
}
/**
 * 28. What will be the result of:
console.log(10 != "10"); // This will print false because != compares values and performs type coercion
console.log(10 !== "10"); // This will print true because !== compares both value and type, and here 10 is a number while "10" is a string
 */
console.log(10 != "10");
console.log(10 !== "10");

//Section 7: Logical & String Operators
/**
 * Use logical operators to check if a variable age
 * is between 18 and 60 inclusive.
 */
let age = 25;
if (age >= 18 && age <= 60) {
    console.log("Age is between 18 and 60");
}
/**
 * Combine two strings "JavaScript" and "is fun"
 * using both + and template literals `${}`.
 */
let str5 = "JavaScript";
let str6 = "is fun";
let combined1 = str5 + " " + str6;
let combined2 = `${str5} ${str6}`;
console.log(combined1);
console.log(combined2);