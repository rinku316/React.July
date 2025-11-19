var a = 10;
console.log(a);  // 10
console.log(typeof a); // Number

var b  = 'Hello';
var b = "Tulacand"
var b = `welcome`;
console.log(b);  // welcome
console.log(typeof b); // String

var c = true;
console.log(c);  // true
console.log(typeof c); // Boolean


var d;
console.log(d);  // undefined
console.log(typeof d); // Undefined

var d;
//console.log(x); // ReferenceError: x is not defined  
console.log(typeof d); // undefined

var z = null;
console.log(z); // null
console.log(typeof z); // object


// complex


// function
function greet() { 
    console.log("Good Morning");
}
greet();

//Array
let numbers = [10,20,30,40,50];
console.log(numbers); // [ 10, 20, 30, 40, 50 ]
console.log(numbers[2]); // 30


// object 
let person = { 
    id: 1,
    name: 'Tulachand',
    age: 24,
    address: "jharsuguda"
};
console.log(person); // 1{ id: 1, name: 'Tulachand', age: 24, address: 'jharsuguda' }
console.log(person.name); // Tulachand
console.log(person.age); // 24