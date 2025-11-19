let a = 10;
let b = 5;
document.writeln("Arithmetic Operator");
document.writeln("<br>");
document.writeln(a+b);
document.writeln("<br>");
document.writeln(a-b);
document.writeln("<br>");
document.writeln(a*b);
document.writeln("<br>");
document.writeln(a/b);
document.writeln("<br>");
document.writeln(a%b);
document.writeln("<br>");
document.writeln(a**b);
document.writeln("<br>");

let x = 8;
document.writeln(x++);
document.writeln(x);
document.writeln("<br>");
let y = 4;
document.writeln(y--);
document.writeln(y);
document.writeln("<br>");

document.writeln("AssignmentOperators")
let c = 5;

document.writeln(c);
document.writeln("<br>");
document.writeln(c+=3);
document.writeln("<br>");
document.writeln(c-=3);
document.writeln("<br>");
document.writeln(c*=3);
document.writeln("<br>");
document.writeln(c/=3);
document.writeln("<br>");
document.writeln(c%=3);
document.writeln("<br>");

let m = 5;
let n = "5";
let o = "5";
document.writeln("Reletional Operator");
document.writeln(m==n); // false
document.writeln("<br>");
document.writeln(m===n); // false
document.writeln("<br>");
document.writeln(m!=o); // false
document.writeln("<br>");
document.writeln(m!==o);// true
document.writeln("<br>");
document.writeln(m<o); // false
document.writeln("<br>");
document.writeln(m<=o); // false
document.writeln("<br>");
document.writeln(m>o); // true
document.writeln("<br>");
document.writeln(m>=o); //true
document.writeln("<br>");

document.writeln("Logical Operators");
document.writeln("<br>");
let age = 8;
console.log(age > 18 && age < 30); // Output: false
console.log(age < 18 || age > 30); // Output: true
document.writeln("check output on console");
document.writeln("<br>");

document.writeln("Ternary operators");
document.writeln("<br>");
// condition ? "Exp 1 (true" : "Exp2 (false"
let canVote = (age >= 18) ? "Yes" : "No";
document.writeln(canVote); // Output: Yes
//to find weather num is even or odd
document.writeln("<br>");
let num = 16;
let res = (num%2==0) ? "Even" : "Odd";
document.writeln(res); // Output: Even

document.writeln("<br>");

document.writeln("Type operators");
document.writeln("<br>");
let p = "10";
document.writeln(p);//10
document.writeln(typeof(p));//string
document.writeln("<br>");
let q = "Hello";
document.writeln(q);//Hello
document.writeln(typeof(q));//String
document.writeln("<br>");
let r = true;
document.writeln(r);//true
document.writeln(typeof(r));//boolean
document.writeln("<br>");
document.writeln("<br>");
console.log(typeof "Hello"); // Output: string 

console.log([1,2,3] instanceof Array); // Output: true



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