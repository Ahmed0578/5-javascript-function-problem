// P1: Check Even or OddWrite a function checkEvenOdd(num) that prints:

// "Even" if the number is even
// "Odd" if the number is odd


// -----------------------------------------------
function check(num) {
    if (num % 2 === 0) {
        console.log(num +  " is Even");
    } else {
        console.log(num +  " is Odd");
    }
}
check(2);
check(3);

// -----------------------------------------------------------

// P2: Calculate Square 

// Create a function square(n) that returns the square of a number.

// ----------------------------------------------------------

function square(n) {
return n * n;    
}
console.log(square(10));
console.log(square(7));

// -----------------------------------------------------------

// P3: Print Table of a Number

//   Create a function printTable(n) that prints the multiplication table of the number up to 10.  

// -----------------------------------------------------------------------------

function printTable(n) {

for (let i = 1; i < 11; i++) {
    console.log(n + " x " + i + " = " + (n*i));
    
}    
}
printTable(5);

// -----------------------------------------------------------------

// P4: Find the Maximum of Two NumbersCreate a function findMax(a, b) that returns the larger of two numbers.

// ---------------------------------------------------------------

function findMax(a , b) {
    if (a > b) {
  return a;        
    } else {
        return b;
    }
    
}
console.log(findMax(10,20));

// ---------------------------------------------------------


// P5:  Check if Number is Positive, Negative, or ZeroWrite a function checkNumber(num) that logs

// "Positive" if the number is greater than 0
// "Negative" if less than 0
// "Zero" if equal to 0

// ------------------------------------

function checkNumber(num) {
   if (num > 0) {
     console.log("postive");
     
   } else if (num < 0) {
     console.log("Negative");
     
   } else {
     console.log("Zero");
     
   } 
}
checkNumber(-2);
checkNumber(2);
checkNumber(0);