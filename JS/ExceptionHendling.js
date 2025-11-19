console.log("start");
try {
var a = 10/x;
} catch (error) {
    console.log("error", error.message);
}
console.log("end");




/* console.log("start");
try {
val  v =  50;

} catch (e) {
    console.log("error", e.message);
}
console.log("end");  */   // We can not use excepetion hendling in this  syntax error


console.log("start");
try {
    var b = 4 / x;
    console.log(b);
} catch (e) {
    console.log("error", e.message);
}

finally {
    console.log("end");
}

