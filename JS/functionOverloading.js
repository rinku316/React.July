function add() {
    if (arguments.length == 0) {
        return 0;
    } else if (arguments.length === 1) {
        return arguments[0];
    } else if (arguments.length === 2) {
        return arguments[0] + arguments[1];
    } else if (arguments.length === 3) {
        return arguments[0] + arguments[1] + arguments[2];
    }
}

console.log(add()); // 0
console.log(add(10)); // 10
console.log(add(10, 20));  //30
console.log(add(10, 20, 30));  //60



// spread / rest operator (...) ES6 feature 
console.log("\n");
function add(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum = sum + num;
    }
    return sum;
}

console.log(add());
console.log(add(10));
console.log(add(10, 20));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30, 40, 50));