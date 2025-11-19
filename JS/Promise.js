p = new Promise((resolve, reject) => {
    app = "BMS";
    if (app === "BMS") {
        resolve("1. Open BMS");
    } else {
        reject("1. App is not BMS");
    }
})

p.then((msg) => {
    console.log(msg);
    console.log("2. search  movies");
})

.then(() => {
    console.log("3. select time");
})

.then(() => {
    console.log("4. select seat");
})

.then(() => {
    console.log("5. book ticket");
})

.catch((e) => {
    console.log(e.message);
})

.finally(() => {
    console.log("6. thank you for using our app");
}) 


// using settimeout inside promise

p2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let app = "FlipkartApp";
        if (app === "FlipkartApp") {
            resolve("1. open Flipkart App");
        } else {
            reject("1. App is not FlipkartApp");
        }
    }, 1000);
}) 

p2.then((app) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(app);
            console.log(`2. search product ${app}`);
            resolve();
        }, 3000);
    });
}) 

p2.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(app);
            console.log(`3 . add to cart ${app}`);
            resolve();
        }, 3000);
    });
})

p2.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(app);
            console.log(`4. proceed to pay ${app}`);
            resolve();
        }, 2000);
    });
})

.catch((e) => {
    console.log(e.message);
})

.finally(() => {
    console.log("5. thank you for shopping");
})