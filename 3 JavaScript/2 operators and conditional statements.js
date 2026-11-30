// arithmetic operators

let a = 10;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);

// increment and decrement operators 

a = 5;

a++;
console.log(a);
a--;
console.log(a);

b = 5;
console.log(++b);
console.log(b);


// assignment operators 

a = 10;

a += 5;
console.log(a);
a -= 5;
console.log(a);
a *= 5;
console.log(a);
a /= 5;
console.log(a);
a %= 5;
console.log(a);

// Comparison Operator 

console.log(10 == 10)
console.log(10 == 9)
console.log(10 != 9)
console.log(10 > 9)
console.log(10 < 9)
console.log(10 <= 9)
console.log(10 >= 9)
console.log(10 === 10)
console.log(10 === "10")
console.log(10 != "9")
console.log(10 !== "10")


// logical operator

let age = 22;

console.log(age >= 18 && age <= 60); // and

let hasEmail = true;
let hasPhone = false;

console.log(hasEmail || hasPhone); // OR


let isLoggedIn = true;

console.log(!isLoggedIn);

// ternary operator 
age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);


// conditional statements 


// if statements
age = 20;

if (age >= 18) {
    console.log("You can vote");
}



// if else statement
age = 16;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// if else if statement

let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else {
    console.log("Need improvement");
}


// Nested if 

age = 22;
let hasLicense = true;

if (age >= 18) {

    if (hasLicense) {
        console.log("You can drive");
    }

}

// switch statement 

let day = 3;

switch (day) {

    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    default:
        console.log("Invalid day");
}

// Truthy and Falsy value
if ("Hello") {
    console.log("This is true");
}

if (0) {
    console.log("This will not execute");
}

// Nullish coalescing operator (??)
let username = null;

result = username ?? "Guest";

console.log(result);