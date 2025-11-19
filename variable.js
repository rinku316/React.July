 
var a = 10;
console.log(a); // Output: 10

var a = 20;
console.log(a); // Output: 20

function test() {   // output: 30
     var a = 30;
        console.log(a);
    }
    test();
    console.log(a);  // Output: 20



// function scope
function example() {
    var d = 10;
    console.log(d); // Output: 10
}
example();
//console.log(d); // Error: d is not defined


{
    var e = 30;
    console.log(e); // Output: 30
}
console.log(e); // Output: 30


let b = 10;
console.log(b); // Output: 10

b = 20;
console.log(b); // Output: 20

// block scope
{
    let g = 20;
    console.log(g); // Output: 20
}
//console.log(g); // Error: g is not defined



//  const 

const pi = 3.14;
console.log(pi); // Output: 3.14

//pi = 3.15; // Error: Assignment to constant variable
//console.log(pi);
{
    const c = 10;
    console.log(c); // Output: 10
}
console.log(c); // Error: c is not defined



