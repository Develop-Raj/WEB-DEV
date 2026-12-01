// for loops 

/* for (initialization; condition; update) {
    // Code
}*/
/*
for (let i = 1; i <= 10; i++){
    console.log(i);
}

// while loops

let i = 5;

while(i <= 10){
    console.log(i);
    i++;
}
*/


//  do while loop

let i = 1;
do {
    console.log(i)
    i++
}while(i < 1)

// for of loop

console.log("\nFor of Loop")


let fruits = ["Apple", "Banana", "Mango"];
for (let f in fruits){
    console.log(f);
}

console.log("\nFor in loop")

let obj = {
    name: "Raj",
    age: 20,
    job: "Data Scientist"
}

for(let key in obj){
    console.log(key, obj[key])
}

console.log("\nBreak Statement");

for(let i = 1; i < 11; i++){
    if(i == 5) break;
    console.log(`1 * ${i} = ${i * 1}`)
}

console.log("\nContinue Statement");

for(let i = 1; i < 11; i++){
    if(i == 5) continue;
    console.log(`1 * ${i} = ${i * 1}`)
}

// functions 
/*
function greet(){
    console.log("Hello world");
}

greet()
greet()

*/
function greet(name) {

    console.log("Hello " + name);

}

greet("Ram");
greet("Shyam");


function add(a, b) {

    return a + b;

}

let result = add(10, 20);

console.log(result);
console.log(add(1,3));

const sub = function(a,b){
    return a - b;
}
console.log(sub(100,40));


const expo = (a,b)=>{
    return a ** b;
}

console.log(expo(5,7))


// call back

const call = (callback)=>{
    console.log("I am raj");
    callback();
}

function message(){
    console.log("Fuck you motherfucker");
}

call(message)

