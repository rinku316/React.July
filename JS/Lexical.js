let gvar = 10;
function outer() {
    let lovar = 20;
    function inner() {
        let bivar = 30;
        console.log(gvar);
        console.log(lovar);
        console.log(bivar);
    }
    inner();
}
outer();
