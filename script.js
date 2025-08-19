// arrays
const fruits = ['apple', 'banana', 'cherry'];
console.log(fruits);
console.log(fruits.length);
console.log(fruits[0]);
console.log(`Last item1: ${fruits[fruits.length - 1]}`);

const numbers = new Array (1, 2, 3, 4, 5);
console.log(numbers);
console.log(numbers.length);
console.log(numbers[2]);

// Array methods
fruits.push('Mango'); // Adds 'Mango' to the end of the array
console.log(`fruits2 : ${fruits}`); // ['apple', 'banana', 'cherry', 'Mango']
console.log(fruits.length); // 4
console.log(fruits[3]); // 'Mango'
console.log(`Last item2: ${fruits[fruits.length - 1]}`);

// Adding multiple items at once
fruits.push('Orange', 'Grapes');
console.log(`fruits3 : ${fruits}`); // ['apple', 'banana', 'cherry', 'Mango', 'Orange', 'Grapes']
console.log(fruits.length);// 6
console.log(fruits[1]); // 'banana'
console.log(`Last item3: ${fruits[fruits.length - 1]}`);

// adding items at the beginning
fruits.unshift("Strawberry", "Kiwi"); // Adds 'Strawberry' to the beginning
console.log(`fruits4 : ${fruits}`); // ['Strawberry', 'Kiwi', 'apple', 'banana', 'cherry', 'Mango', 'Orange', 'Grapes']
console.log(fruits.length); // 8
console.log(fruits[1]); // 'Kiwi'
console.log(`Last item4: ${fruits[fruits.length - 1]}`);

// Removing the last item
fruits.pop(); // Removes 'Grapes' from the end
console.log(`fruits5 : ${fruits}`); // ['apple', 'banana', 'cherry', 'Mango', 'Orange']
console.log(fruits.length); // 4
console.log(fruits[1]); // 'banana'
console.log(fruits[fruits.length - 1]); // 'Orange'

// Removing the first item
fruits.shift(); // Removes 'Strawberry' from the beginning
console.log(`fruits6 : ${fruits}`); // ['Kiwi', 'apple', 'banana', 'cherry', 'Mango', 'Orange']
console.log(fruits.length); // 6
console.log(fruits[0]); // 'Kiwi'
console.log(fruits[fruits.length - 1]); // 'Orange'

// concat arrays
const vegetables = ['carrot', 'broccoli', 'spinach'];
const combinedArray = fruits.concat(vegetables);
console.log(`combinedArray: ${combinedArray}`); // ['Kiwi', 'apple', 'banana', 'cherry', 'Mango', 'Orange', 'carrot', 'broccoli', 'spinach']
console.log(`fruits7 : ${fruits}`); // ['Kiwi', 'apple', 'banana', 'cherry', 'Mango', 'Orange']
console.log(`vegetables: ${vegetables}`); // ['carrot', 'broccoli', 'spinach']

const combinedArray1 = vegetables.concat(fruits);
console.log(`combinedArray1: ${combinedArray1}`); // ['carrot', 'broccoli', 'spinach', 'Kiwi', 'apple', 'banana', 'cherry', 'Mango', 'Orange']

// Reversing an array
const numbers1 = [1, 2, 3, 4, 5];
console.log(`numbers1: ${numbers1}`); // [1, 2, 3, 4, 5]
numbers1.reverse();
console.log(`Reversed numbers1: ${numbers1}`); // [5, 4, 3, 2, 1]

// Sorting an array
const numbers2 = [5, 3, 8, 1, 2];
console.log(`numbers2: ${numbers2}`); // [5, 3, 8, 1, 2]
numbers2.sort((a, b) => a - b); // Sorts in ascending order
console.log(`Sorted numbers2: ${numbers2}`); // [1, 2, 3, 5, 8]

// desceding order
numbers2.sort((a, b) => b - a); // Sorts in descending order
console.log(`Sorted in descending order: ${numbers2}`); // [8, 5, 3, 2, 1]

// ForEach method
const fruits1 = ['apple', 'banana', 'cherry'];
fruits1.forEach((fruit, index) => {
    console.log(`Index: ${index + 1}, Fruit: ${fruit}`);
});