
function add() {  // no input no return type
    let a = 10;
    let b = 20;
    let c = a + b;
    console.log(c);
}
add();


function add(a, b) { // with input no return type
    let c = a + b;
    console.log(c);
}



function add() { // no input with return type
    let a = 10;
    let b = 20;
    let c = a + b;
    return c;
}
console.log(add());



function add(a, b) { // with input with return type
    let c = a + b;
    return c;
}
console.log(add(10, 20));



// Function Declaration
function square(num) {
    return num * num;
}
console.log(square(4));

// Function Expression
let square = function(num) {
    return num * num;
}
console.log(square(5));

// Arrow Function
let square = num => num * num;
console.log(square(6));


let grect = () => console.log("Good Morning");
grect();




let add = (a,b) => a + b;
console.log(add(10,20));




let add = (a,b) => {
    let sum = a + b;
    console.log(sum);
}
add(10,20);




