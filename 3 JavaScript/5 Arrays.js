let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits.length);

fruits.push("Orange")

fruits[1] = "Pineapple"

fruits.unshift("Kiwi");

console.log(fruits);

fruits.pop();

console.log(fruits);
fruits.splice(1, 1);
fruits.splice(1, 0, "Banana");

let numbers = [10, 20, 30, 40, 50];

let result = numbers.slice(1, 4);

console.log(result);

numbers = [1, 2, 3, 4];

result = numbers.map(function(number) {
    return number * 2;
});

console.log(result);


numbers = [1, 2, 3, 4, 5, 6];

result = numbers.filter(function(number) {
    return number % 2 === 0;
});

console.log(result);

numbers = [10, 20, 30, 40];

result = numbers.reduce(function(total, number) {
    return total + number;
}, 0);

console.log(result);


numbers = [10, 20, 30, 40];

result = numbers.find(number => number > 20);

console.log(result);