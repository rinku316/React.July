/*setTimeout( () => {
    console.log("Open BMS");
},1000)
setTimeout( () => {
    console.log("Search movies");
},5000);

setTimeout( () => {
    console.log("select time");
},3000);

setTimeout( () => {
    console.log("select seat");
},8000);

setTimeout( () => {
    console.log("book ticket");
},2000); */


setTimeout( () => {
    console.log("open bookmyshow");
    setTimeout( () => {
        console.log("search movies");
        setTimeout( () => {
            console.log("select time");
            setTimeout( () => {
                console.log("select seat");
                setTimeout( () => {
                    console.log("book ticket");
                },2000);
            },8000);
        },3000);
    },5000);
},4000);