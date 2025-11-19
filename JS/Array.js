// using []
const even = [2,4,6,8,10];
console.log(even); 
console.log(even[4]); 


// Using constructor
let odd = new Array(1,3,5,7,9);
console.log(odd);
console.log(odd[2]);
console.log(odd[7]); // undefined


// ADD & REMOVE
let color = new Array("red","green","blue","white");
color.push("black");  // add element at last
console.log(color);

color.unshift("yellow"); // add element at first
console.log(color);

color.pop(); // remove last element
color.shift(); // remove first element
console.log(color); 

// Update
color[2] = "pink";


const numArr = [2,4,6,8,10];
console.log(numArr);

//splice - array.splice(starting index, how many elements to be removed, elements to be added)
numArr.splice(1,5, 4,8,9,0,'hello', 'world');
console.log(numArr); // [ 2, 4, 8, 10 ]

// slice - array.slice(starting index, ending index)
let newNum = numArr.slice(1,4);
console.log(newNum); // [ 4, 8, 10 ]


const latters  = ['b', 'd', 'a', 'c', 'e', 'a'];
console.log(latters.indexOf('a'));  //2
console.log(latters.indexOf('z'));  // -1  not prsent
console.log(latters.includes('d')); // true
console.log(latters.includes('x')); // false
console.log(latters);
console.log(latters.sort()); // [ 'a', 'a', 'b', 'c', 'd', 'e' ]
console.log(latters.reverse()); // [ 'e', 'd', 'c', 'b', 'a', 'a' ]
console.log(latters.length); // 6

const numbers = [3, 2, 5, 1, 4];
console.log(numbers);
console.log(numbers.sort()); // [ 1, 2, 3, 4, 5 ]  // sorts as strings
console.log(numbers.reverse()); // [ 5, 4, 3, 2, 1 ]
console.log(numbers.length); // 5

let fruits = ["apple", "banana", "mango"];
fruits.forEach(fruit => console.log(fruit + " ")); // apple banana mango


let number = [1, 2, 3];
let squared = number.map(num => num * num);
console.log(number); // [1, 2, 3]
console.log(squared); // [1, 4, 9]


let nums1 = [1, 3 , 5];
let nums2 = [2, 4, 6];
let combined = nums1.concat(nums2);
console.log(combined); // [ 1, 3, 5, 2, 4, 6 ]
console.log(combined.sort()); // [ 1, 2, 3, 4, 5, 6 ]


let numbers1 = [1, 2, 3, 4, 5];
let evenNumber = numbers1.filter(num => num % 2 === 0);
console.log(evenNumber); // [ 2, 4 ]


let num1 = [1, 2, 3, 4];
let sum = num1.reduce((sum, num) => sum + num);
console.log(sum); // 10


let word = ["Hello", "world"];
console.log(word.join(" ")); // Hello world


//Destructuring Array  &  => function  (ES6 feature)

let fruit = ["apple", "banana", "mango"];
console.log(fruit);
let [first, second, third] = fruit;
console.log(second); // banana
console.log(third); // mango
console.log(first); // apple


// If Statement - A student is eligible for voting if age ≥ 18.
function  eligble(age)  {
    if(age >= 18) {
        console.log("Eligible for voting");
    }

}


// If-Else Statement - Write a program to check if a number is positive or negative.


    let num = 4;
    if(num  >= 0) {
        console.log(num , " is positive");
    } else {
        console.log(num , " is negative");
    }


//If-Else Ladder- Check if a number is positive, negative, or zero.

        num = -7;
    if(num > 0) {
        console.log(num , " is positive");
    } else if(num < 0) {
        console.log(num , " is negative");
    } else if(num === 0) {
        console.log(num , " is zero");
    }




//Nested If - A student passes if marks ≥ 40. If marks ≥ 80, show “Distinction”.

    let marks = 85;
    if (marks >= 40) {
        if(marks >= 80) {
            console.log("Distinction");
        }
        else {
            console.log("Pass");
        }
    } else {
        console.log("not distinction");   
    }




//Switch Case 1. Print the grade based on letter (A=Excellent, B=Good, C=Average, D=Poor).
    let latter = 'A';
    switch(latter) {
        case 'A':
            console.log("Excellent")
            break;
        case 'B':
            console.log("Good");
            break;
        case 'C':
            console.log("Average");
            break;
        case 'D':
            console.log("Poor");
            break;
        default:
            console.log("Invalid grade");
    }



//2. print the season based on months in the year (3,4,5 - summer) (11,12,1,2 - winter) (6,7,8,9 - rainy)

    let month = 5;
    switch(month) {
        case 3:
        case 4:
        case 5:
        case 6:
            console.log("Summer");
            break;
        case 11:
        case 12:
        case 1:
        case 2:
            console.log("Winter");
            break;
        case 7:
        case 8:
        case 9:
        case 10:
            console.log("Rainy");
            break;
        default:
            console.log("Invalid month");
    }




//For Loop - Print the first 10 natural numbers.
for(let i = 1; i <= 10; i++) {
    console.log(i);
}

//While Loop - Print numbers from 1 to 5 using while loop.
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// do-while loop first 5 multiple of 2.
let z = 1;
do {
    process.stdout.write(z * 2 + " ");
    z++;
} while (z <= 5);
//Do-While Loop: ATM machine: Keep asking PIN until the user enters 1234.
/*let pin;
do {
    pin = prompt("Enter your PIN:");
    pin = Number(pin)
} while (pin !== 1234);
console.log("PIN accepted. Access granted."); */

//For…of Loop - Print all fruits in a basket.
let basket = ["apple", "banana", "mango"];
console.log(basket);
for (let fruit of basket) {
    console.log(fruit);
}
 
//For…in - Print all student details from an object.
let student = {number: 1, name: "john", age: 20};
for (let key  in student) {
    console.log(key + " : " + student[key]);
    console.log(key);
    console.log(student.number);
    console.log(student.name);
    console.log(student.age);
}


//forEach Loop - Print the squares of all numbers in an array.
let numbe = [1, 2, 3, 4, 5];
numbe.forEach(function(num) {
    console.log(num * num);
});









// ------------------ control flow modifiers------------------------

//Break Statement - Question: Stop printing when number reaches 3.

for (let i = 1; i <= 5; i++) {
    if (i===3) {
        break;
    }
    console.log(i);
}

//Continue Statement -Question: Skip printing number 3.
for (let i = 1; i <= 5; i++) {
    if (i===3) {
        continue;
    }
    console.log(i);
}

console.log(b);
let b = 10;
console.log(b);