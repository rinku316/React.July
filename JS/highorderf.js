   function x() {
        var a = 10;
        return function y() {
            console.log(a);
        }
    }
    let res = x();
    res();
    res();
    res();
    res();
    res();
    res();
    res();
    res();
    res();
    res();